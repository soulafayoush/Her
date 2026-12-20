"use server";

import { createHash } from "node:crypto";
import { after } from "next/server";
import { getClientIp } from "@/lib/ip";
import { allow } from "@/lib/rate-limit";
import { db } from "@/db";
import { contactMessages } from "@/db/schema";

export interface ContactState {
  ok: boolean;
  message: string;
  errors?: Partial<Record<"name" | "email" | "message", string>>;
}

const LIMITS = { name: 100, email: 254, message: 3000 };
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function sendContactMessage(
  _prev: ContactState,
  formData: FormData
): Promise<ContactState> {
  // Honeypot: real users never fill this hidden field
  if (String(formData.get("website") ?? "").length > 0) {
    return { ok: true, message: "تم إرسال رسالتك، شكراً لتواصلك." };
  }

  const name = String(formData.get("name") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();
  const message = String(formData.get("message") ?? "").trim();

  const errors: NonNullable<ContactState["errors"]> = {};
  if (!name || name.length > LIMITS.name) errors.name = "الرجاء إدخال اسم صحيح.";
  if (!EMAIL_RE.test(email) || email.length > LIMITS.email) errors.email = "الرجاء إدخال بريد إلكتروني صحيح.";
  if (message.length < 5 || message.length > LIMITS.message) errors.message = "الرسالة يجب أن تكون بين 5 و3000 حرف.";
  if (Object.keys(errors).length > 0) {
    return { ok: false, message: "تحققي من الحقول المحددة.", errors };
  }

  // Shared (database) limits so they hold across many server instances:
  //  - per IP (skipped when the IP cannot be determined, so unknown clients never share one bucket)
  //  - per email address: stops one address from flooding the inbox from many IPs
  //  - site-wide: stops floods that rotate both
  const ip = await getClientIp();
  const emailKey = createHash("sha256").update(email.toLowerCase()).digest("hex").slice(0, 32);
  const checks = await Promise.all([
    ip === "unknown" ? true : allow(`contact:ip:${ip}`, 5, 10 * 60),
    allow(`contact:email:${emailKey}`, 3, 60 * 60),
    allow("contact:global", 60, 60 * 60),
  ]);
  if (checks.some((ok) => !ok)) {
    return { ok: false, message: "محاولات كثيرة، الرجاء المحاولة بعد قليل." };
  }

  // 1) Always save the message: this is the source of truth
  try {
    await db.insert(contactMessages).values({ name, email, message });
  } catch (err) {
    console.error("Failed to save contact message", err instanceof Error ? err.message : "unknown");
    return { ok: false, message: "تعذّر حفظ الرسالة، حاولي مرة أخرى لاحقاً." };
  }

  // 2) Optional email notification. Runs AFTER the response is sent, so the visitor never waits
  //    for Resend, and a slow or failing provider cannot affect the form.
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL;
  if (apiKey && to && from) {
    after(async () => {
      try {
        const res = await fetch("https://api.resend.com/emails", {
          method: "POST",
          headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
          signal: AbortSignal.timeout(5000),
          body: JSON.stringify({
            from,
            to,
            reply_to: email,
            subject: `رسالة جديدة من موقع لها - ${name}`.replace(/[\r\n]/g, " "),
            text: `الاسم: ${name}\nالإيميل: ${email}\n\n${message}`,
          }),
        });
        if (!res.ok) console.error("Resend notification failed, status", res.status); // never log the body (personal data)
      } catch (err) {
        console.error("Resend notification error", err instanceof Error ? err.name : "unknown");
      }
    });
  }

  return { ok: true, message: "تم إرسال رسالتك، سنرد عليكِ قريباً." };
}

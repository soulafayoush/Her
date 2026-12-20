"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import QRCode from "react-qr-code";
import { authClient } from "@/lib/auth-client";
import { AppLink } from "@/components/ui/AppLink";

const input =
  "w-full px-4 py-3 text-sm rounded-xl bg-gray-50 border border-gray-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-purple/30";
const btn =
  "px-6 py-2.5 rounded-full bg-brand-purple text-white text-sm font-medium hover:bg-brand-purple/90 disabled:opacity-60";

export function SecuritySettings({ twoFactorEnabled, email }: { twoFactorEnabled: boolean; email: string }) {
  const router = useRouter();
  const [step, setStep] = useState<"idle" | "scan">("idle");
  const [totpURI, setTotpURI] = useState("");
  const [backupCodes, setBackupCodes] = useState<string[]>([]);
  const [msg, setMsg] = useState("");
  const [pending, setPending] = useState(false);

  async function startEnroll(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setMsg("");
    setPending(true);
    const password = String(new FormData(e.currentTarget).get("password") ?? "");
    const { data, error } = await authClient.twoFactor.enable({ password });
    setPending(false);
    if (error || !data) return setMsg("كلمة المرور غير صحيحة.");
    // The response is a union: only the "totp" variant carries the QR URI and backup codes
    if (data.method !== "totp") return setMsg("طريقة التحقق غير مدعومة.");
    setTotpURI(data.totpURI);
    setBackupCodes(data.backupCodes);
    setStep("scan");
  }

  async function confirmCode(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setMsg("");
    setPending(true);
    const code = String(new FormData(e.currentTarget).get("code") ?? "").trim();
    const { error } = await authClient.twoFactor.verifyTotp({ code });
    setPending(false);
    if (error) return setMsg("الرمز غير صحيح، حاولي مرة أخرى.");
    router.replace("/admin");
    router.refresh();
  }

  async function disable(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setMsg("");
    const password = String(new FormData(e.currentTarget).get("password") ?? "");
    const { error } = await authClient.twoFactor.disable({ password });
    if (error) return setMsg("كلمة المرور غير صحيحة.");
    router.refresh();
  }

  async function signOutEverywhere() {
    await authClient.revokeSessions();
    router.replace("/admin/login");
    router.refresh();
  }

  return (
    <main className="min-h-screen bg-gray-50 p-4 md:p-8" dir="rtl">
      <div className="max-w-xl mx-auto space-y-6">
        <header className="flex items-center justify-between">
          <h1 className="text-xl font-bold text-brand-purple">الأمان</h1>
          <AppLink href="/admin" className="text-sm text-brand-purple hover:underline">العودة للوحة</AppLink>
        </header>
        <p className="text-sm text-gray-600" dir="ltr">{email}</p>

        <section className="bg-white rounded-2xl p-6 shadow-sm space-y-4">
          <h2 className="font-bold text-brand-dark">التحقق بخطوتين (2FA)</h2>

          {twoFactorEnabled ? (
            <form onSubmit={disable} className="space-y-3">
              <p className="text-sm text-green-700">مفعّل.</p>
              <label htmlFor="pw-disable" className="block text-sm">كلمة المرور لإيقافه</label>
              <input id="pw-disable" name="password" type="password" required autoComplete="current-password" dir="ltr" className={input} />
              <button type="submit" className="px-6 py-2.5 rounded-full bg-red-600 text-white text-sm font-medium hover:bg-red-700">إيقاف 2FA</button>
            </form>
          ) : step === "idle" ? (
            <form onSubmit={startEnroll} className="space-y-3">
              <p className="text-sm text-amber-700">غير مفعّل. التفعيل مطلوب للوصول إلى لوحة التحكم.</p>
              <label htmlFor="pw-enable" className="block text-sm">كلمة المرور</label>
              <input id="pw-enable" name="password" type="password" required autoComplete="current-password" dir="ltr" className={input} />
              <button type="submit" disabled={pending} className={btn}>بدء التفعيل</button>
            </form>
          ) : (
            <div className="space-y-5">
              <p className="text-sm">1) امسحي الرمز بتطبيق مصادقة (Google Authenticator أو Aegis أو 1Password).</p>
              <div className="bg-white p-3 inline-block border rounded-xl">
                <QRCode value={totpURI} size={176} />
              </div>
              <div>
                <p className="text-sm font-medium mb-2">2) احفظي رموز الطوارئ في مكان آمن. كل رمز يعمل مرة واحدة وتظهر الآن فقط:</p>
                <ul dir="ltr" className="grid grid-cols-2 gap-1 text-sm font-mono bg-gray-50 rounded-xl p-3">
                  {backupCodes.map((c) => <li key={c}>{c}</li>)}
                </ul>
              </div>
              <form onSubmit={confirmCode} className="space-y-3">
                <label htmlFor="code" className="block text-sm">3) أدخلي الرمز الظاهر في التطبيق للتأكيد</label>
                <input id="code" name="code" required inputMode="numeric" autoComplete="one-time-code" dir="ltr" className={input} />
                <button type="submit" disabled={pending} className={btn}>تأكيد وتفعيل</button>
              </form>
            </div>
          )}
          {msg && <p role="alert" className="text-sm text-red-600">{msg}</p>}
        </section>

        <section className="bg-white rounded-2xl p-6 shadow-sm space-y-3">
          <h2 className="font-bold text-brand-dark">الجلسات</h2>
          <p className="text-sm text-gray-600">تنتهي الجلسة تلقائياً بعد 8 ساعات. إذا شككتِ بأي جهاز، أنهي كل الجلسات.</p>
          <button type="button" onClick={signOutEverywhere} className="px-6 py-2.5 rounded-full border border-red-300 text-red-600 text-sm font-medium hover:bg-red-50">
            تسجيل الخروج من كل الأجهزة
          </button>
        </section>
      </div>
    </main>
  );
}

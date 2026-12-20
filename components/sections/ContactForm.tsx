"use client";

import { useActionState } from "react";
import { Send } from "lucide-react";
import { sendContactMessage, type ContactState } from "@/app/actions/contact";

const initialState: ContactState = { ok: false, message: "" };

const fieldClass =
  "w-full px-0 py-2 text-sm bg-transparent border-0 border-b border-gray-300 text-brand-dark placeholder:text-gray-400 focus:outline-none focus-visible:border-brand-purple focus-visible:border-b-2 transition-colors";

/**
 * Contact Form Component
 * Server Action + useActionState: validation on the server, pending state, success/error feedback.
 */
export function ContactForm() {
  const [state, formAction, pending] = useActionState(sendContactMessage, initialState);

  if (state.ok) {
    return (
      <div role="status" className="py-10 text-center">
        <p className="text-base font-medium text-brand-purple">{state.message}</p>
      </div>
    );
  }

  return (
    <form action={formAction} className="space-y-5" noValidate>
      <p className="text-sm font-medium text-brand-dark mb-4">راسلينا عبر الإيميل:</p>

      {/* Honeypot (hidden from people, bots fill it) */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="website">website</label>
        <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div>
        <label htmlFor="name" className="block text-xs text-gray-500 mb-1.5">الاسم</label>
        <input
          id="name"
          name="name"
          type="text"
          required
          maxLength={100}
          autoComplete="name"
          placeholder="اسمك الكريم"
          aria-invalid={!!state.errors?.name}
          aria-describedby={state.errors?.name ? "name-error" : undefined}
          className={fieldClass}
        />
        {state.errors?.name && <p id="name-error" className="text-xs text-red-600 mt-1">{state.errors.name}</p>}
      </div>

      <div>
        <label htmlFor="email" className="block text-xs text-gray-500 mb-1.5">الإيميل</label>
        <input
          id="email"
          name="email"
          type="email"
          required
          maxLength={254}
          autoComplete="email"
          placeholder="example@email.com"
          dir="ltr"
          aria-invalid={!!state.errors?.email}
          aria-describedby={state.errors?.email ? "email-error" : undefined}
          className={fieldClass}
        />
        {state.errors?.email && <p id="email-error" className="text-xs text-red-600 mt-1">{state.errors.email}</p>}
      </div>

      <div>
        <label htmlFor="message" className="block text-xs text-gray-500 mb-1.5">الرسالة</label>
        <textarea
          id="message"
          name="message"
          required
          rows={3}
          maxLength={3000}
          placeholder="اكتبي رسالتك هنا..."
          aria-invalid={!!state.errors?.message}
          aria-describedby={state.errors?.message ? "message-error" : undefined}
          className={`${fieldClass} resize-none`}
        />
        {state.errors?.message && <p id="message-error" className="text-xs text-red-600 mt-1">{state.errors.message}</p>}
      </div>

      {state.message && !state.ok && (
        <p role="alert" className="text-sm text-red-600">{state.message}</p>
      )}

      <button
        type="submit"
        disabled={pending}
        className="inline-flex items-center gap-2 px-6 py-2.5 bg-brand-purple text-white text-sm font-medium rounded-full hover:bg-brand-purple/90 transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
      >
        {pending ? "جارٍ الإرسال..." : "إرسال"}
        <Send className="w-4 h-4" />
      </button>
    </form>
  );
}

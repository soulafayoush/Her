"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";

export default function TwoFactorPage() {
  const router = useRouter();
  const [useBackup, setUseBackup] = useState(false);
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    setPending(true);
    const code = String(new FormData(e.currentTarget).get("code") ?? "").trim();
    const { error } = useBackup
      ? await authClient.twoFactor.verifyBackupCode({ code })
      : await authClient.twoFactor.verifyTotp({ code });
    setPending(false);
    if (error) {
      setError(error.status === 429 ? "محاولات كثيرة. الرجاء الانتظار قليلاً." : "الرمز غير صحيح.");
      return;
    }
    router.replace("/admin");
    router.refresh();
  }

  return (
    <main className="min-h-screen flex items-center justify-center bg-gradient-to-br from-brand-purple-light/10 via-white to-brand-cyan-light/10 p-4" dir="rtl">
      <form onSubmit={onSubmit} className="w-full max-w-sm bg-white rounded-3xl shadow-lg p-8 space-y-5">
        <h1 className="text-xl font-bold text-brand-purple text-center">التحقق بخطوتين</h1>
        <p className="text-sm text-gray-600 text-center">
          {useBackup ? "أدخلي أحد رموز الطوارئ المحفوظة." : "أدخلي الرمز المكوّن من 6 أرقام من تطبيق المصادقة."}
        </p>
        <div>
          <label htmlFor="code" className="block text-sm font-medium text-brand-dark mb-2">الرمز</label>
          <input
            id="code"
            name="code"
            required
            autoComplete="one-time-code"
            inputMode={useBackup ? "text" : "numeric"}
            dir="ltr"
            className="w-full px-4 py-3 text-sm rounded-xl bg-gray-50 border border-gray-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-purple/30"
          />
        </div>
        {error && <p role="alert" className="text-sm text-red-600">{error}</p>}
        <button type="submit" disabled={pending} className="w-full py-3 rounded-full bg-brand-purple text-white text-sm font-medium hover:bg-brand-purple/90 disabled:opacity-60">
          {pending ? "جارٍ التحقق..." : "تأكيد"}
        </button>
        <button type="button" onClick={() => { setUseBackup(!useBackup); setError(""); }} className="w-full text-xs text-brand-purple hover:underline">
          {useBackup ? "استخدام تطبيق المصادقة" : "استخدام رمز طوارئ"}
        </button>
      </form>
    </main>
  );
}

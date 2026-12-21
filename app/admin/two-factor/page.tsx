"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";
import { AuthShell } from "@/components/admin/AuthShell";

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
    <AuthShell title="التحقق بخطوتين" subtitle="حماية إضافية لحساب الإدارة">
      <form onSubmit={onSubmit} className="space-y-5">
        <p className="text-sm text-gray-600 text-center bg-brand-purple/5 border border-brand-purple/10 rounded-xl px-4 py-3">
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
            className="w-full px-4 py-3 text-sm rounded-xl bg-gray-50 border border-gray-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-purple/30 focus-visible:border-brand-purple transition-colors tracking-[0.4em] text-center font-bold"
          />
        </div>
        {error && (
          <p role="alert" className="text-sm text-red-700 bg-red-50 border border-red-100 rounded-xl px-4 py-3 text-center">
            {error}
          </p>
        )}
        <button
          type="submit"
          disabled={pending}
          className="w-full py-3 rounded-full bg-gradient-to-l from-brand-purple-light to-brand-purple text-white text-sm font-bold shadow-md shadow-brand-purple/25 hover:shadow-lg hover:-translate-y-px transition-all disabled:opacity-60 disabled:hover:translate-y-0"
        >
          {pending ? "جارٍ التحقق..." : "تأكيد"}
        </button>
        <button
          type="button"
          onClick={() => { setUseBackup(!useBackup); setError(""); }}
          className="w-full text-xs text-brand-purple hover:underline"
        >
          {useBackup ? "استخدام تطبيق المصادقة" : "استخدام رمز طوارئ"}
        </button>
      </form>
    </AuthShell>
  );
}

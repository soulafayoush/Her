"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";

export default function AdminLoginPage() {
  const router = useRouter();
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    setPending(true);
    const fd = new FormData(e.currentTarget);
    // When the account has 2FA, the client plugin redirects to /admin/two-factor automatically
    const { error } = await authClient.signIn.email({
      email: String(fd.get("email") ?? ""),
      password: String(fd.get("password") ?? ""),
    });
    setPending(false);
    if (error) {
      // Same message for every failure: do not reveal whether the email exists
      setError(
        error.status === 429
          ? "محاولات كثيرة. الرجاء الانتظار بضع دقائق ثم المحاولة."
          : "بيانات الدخول غير صحيحة."
      );
      return;
    }
    router.replace("/admin");
    router.refresh();
  }

  const input =
    "w-full px-4 py-3 text-sm rounded-xl bg-gray-50 border border-gray-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-purple/30 focus-visible:border-brand-purple";

  return (
    <main className="min-h-screen flex items-center justify-center bg-gradient-to-br from-brand-purple-light/10 via-white to-brand-cyan-light/10 p-4" dir="rtl">
      <form onSubmit={onSubmit} className="w-full max-w-sm bg-white rounded-3xl shadow-lg p-8 space-y-5">
        <h1 className="text-xl font-bold text-brand-purple text-center">تسجيل دخول الإدارة</h1>

        <div>
          <label htmlFor="email" className="block text-sm font-medium text-brand-dark mb-2">الإيميل</label>
          <input id="email" name="email" type="email" required autoComplete="username" dir="ltr" className={input} />
        </div>
        <div>
          <label htmlFor="password" className="block text-sm font-medium text-brand-dark mb-2">كلمة المرور</label>
          <input id="password" name="password" type="password" required autoComplete="current-password" dir="ltr" className={input} />
        </div>

        {error && <p role="alert" className="text-sm text-red-600">{error}</p>}

        <button
          type="submit"
          disabled={pending}
          className="w-full py-3 rounded-full bg-brand-purple text-white text-sm font-medium hover:bg-brand-purple/90 disabled:opacity-60"
        >
          {pending ? "جارٍ الدخول..." : "دخول"}
        </button>
      </form>
    </main>
  );
}

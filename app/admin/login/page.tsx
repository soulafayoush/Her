"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";
import { AuthShell } from "@/components/admin/AuthShell";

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
    "w-full px-4 py-3 text-sm rounded-xl bg-gray-50 border border-gray-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-purple/30 focus-visible:border-brand-purple transition-colors";

  return (
    <AuthShell title="تسجيل دخول الإدارة" subtitle="لوحة تحكم مبادرة لها">
      <form onSubmit={onSubmit} className="space-y-5">
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-brand-dark mb-2">الإيميل</label>
          <input id="email" name="email" type="email" required autoComplete="username" dir="ltr" className={input} />
        </div>
        <div>
          <label htmlFor="password" className="block text-sm font-medium text-brand-dark mb-2">كلمة المرور</label>
          <input id="password" name="password" type="password" required autoComplete="current-password" dir="ltr" className={input} />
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
          {pending ? "جارٍ الدخول..." : "دخول"}
        </button>
      </form>
    </AuthShell>
  );
}

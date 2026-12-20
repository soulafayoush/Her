import type { Metadata } from "next";

// Keep every admin page (including the login page) out of search engines
export const metadata: Metadata = {
  title: {
    default: "لوحة التحكم | لها",
    template: "%s | لوحة التحكم | لها",
  },
  robots: { index: false, follow: false, nocache: true },
};

export default function AdminRootLayout({ children }: { children: React.ReactNode }) {
  return children;
}

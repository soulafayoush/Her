import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "المقالات",
  description:
    "مقالات متنوعة في الصحة والتطوير والنمو الشخصي - مقالات توعوية للمرأة في جميع المجالات من مبادرة لها.",
  alternates: {
    canonical: "/articles",
  },
  openGraph: {
    title: "المقالات | لها",
    description:
      "مقالات متنوعة في الصحة والتطوير والنمو الشخصي للمرأة.",
    url: "/articles",
    type: "website",
    images: [{ url: "/logo.png", width: 512, height: 487, alt: "لها" }],
  },
};

import { ArticlesPageView } from "@/components/pages/ArticlesPageView";

// ISR: static HTML refreshed hourly and on demand when the admin saves
export const revalidate = 3600;

export default function ArticlesPage() {
  return <ArticlesPageView page={1} />;
}

import type { Metadata, Viewport } from "next";
import { Tajawal } from "next/font/google";
import { siteUrl } from "@/lib/site-url";
import "./globals.css";

// Tajawal as the primary Arabic font via next/font
// (self-hosted, no external requests, automatic optimization)
const tajawal = Tajawal({
  subsets: ["arabic", "latin"],
  variable: "--font-tajawal",
  display: "swap",
  weight: ["400", "500", "700", "800"],
});

// ===== SEO Metadata =====
// Set NEXT_PUBLIC_SITE_URL to the full production URL (must include https://)
// siteUrl() tolerates a missing protocol so a bad value can never break the build

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl()),
  title: {
    default: "لها | مبادرة رقمية تطوعية لتمكين المرأة",
    template: "%s | لها",
  },
  description:
    "لها - مبادرة رقمية تطوعية مجانية تستهدف الفتيات السوريات والعربيات، تقدم دورات تدريبية واستشارات نفسية ومقالات ومجلة إلكترونية لتمكين المرأة في مختلف المجالات.",
  keywords: [
    "لها",
    "مبادرة لها",
    "تمكين المرأة",
    "دورات تدريبية",
    "استشارات نفسية",
    "مقالات",
    "مجلة إلكترونية",
    "سوريا",
    "المرأة العربية",
  ],
  authors: [{ name: "مبادرة لها" }],
  creator: "مبادرة لها",
  publisher: "مبادرة لها",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  // OpenGraph metadata (Facebook, LinkedIn, etc.)
  openGraph: {
    type: "website",
    locale: "ar_SY",
    url: siteUrl(),
    siteName: "لها",
    title: "لها | مبادرة رقمية تطوعية لتمكين المرأة",
    description:
      "مبادرة رقمية تطوعية مجانية تستهدف الفتيات السوريات والعربيات، تقدم دورات تدريبية واستشارات نفسية ومقالات ومجلة إلكترونية.",
    images: [
      {
        url: "/logo.png",
        width: 512,
        height: 487,
        alt: "لها - مبادرة لتمكين المرأة",
      },
    ],
  },
  // Twitter Card metadata
  twitter: {
    card: "summary_large_image",
    title: "لها | مبادرة رقمية تطوعية لتمكين المرأة",
    description:
      "مبادرة رقمية تطوعية مجانية تستهدف الفتيات السوريات والعربيات.",
    images: ["/logo.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: "/",
    languages: {
      "ar-SY": "/",
    },
  },
  category: "education",
};

export const viewport: Viewport = {
  themeColor: "#6527BE",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl" className={tajawal.variable}>
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}

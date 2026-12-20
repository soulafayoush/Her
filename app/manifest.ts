import type { MetadataRoute } from "next";

/**
 * Web App Manifest (manifest.json)
 * Enables "Add to Home Screen" on mobile devices
 * and defines the app's icon, name, and theme color.
 * Accessible at /manifest.json
 */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "لها - مبادرة لتمكين المرأة",
    short_name: "لها",
    description:
      "مبادرة رقمية تطوعية مجانية تستهدف الفتيات السوريات والعربيات",
    start_url: "/",
    display: "standalone",
    background_color: "#FFFFFF",
    theme_color: "#6527BE",
    orientation: "portrait-primary",
    dir: "rtl",
    lang: "ar",
    categories: ["education", "lifestyle"],
    icons: [
      {
        src: "/logo.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/logo.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
  };
}

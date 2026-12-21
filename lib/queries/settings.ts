import "server-only";
import { unstable_cache } from "next/cache";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import { siteSettings as settingsTable, type SiteSettingsRow } from "@/db/schema";
import { siteSettings as defaults } from "@/lib/data";
import type { SiteSettings } from "@/types";

function toSettings(row: SiteSettingsRow): SiteSettings {
  return {
    ...defaults,
    contact: {
      phone: row.phone,
      email: row.email,
      address: row.address,
      social: {
        facebook: row.facebook,
        facebookGroup: row.facebookGroup,
        instagram: row.instagram,
        twitter: row.twitter,
        telegram: row.telegram,
        whatsapp: row.whatsapp,
        linkedin: row.linkedin,
        youtube: row.youtube,
      },
    },
  };
}

export async function getSettingsRow(): Promise<SiteSettingsRow | undefined> {
  const [row] = await db.select().from(settingsTable).where(eq(settingsTable.id, "main")).limit(1);
  return row;
}

/** Public contact info. Cached; the admin save calls revalidateTag("site-settings"). */
export const getSiteSettings = unstable_cache(
  async (): Promise<SiteSettings> => {
    try {
      const row = await getSettingsRow();
      return row ? toSettings(row) : defaults;
    } catch (err) {
      console.error("settings query failed", err instanceof Error ? err.message : "unknown");
      return defaults; // never break the whole site because of the footer
    }
  },
  ["site-settings"],
  { tags: ["site-settings"], revalidate: 300 }
);

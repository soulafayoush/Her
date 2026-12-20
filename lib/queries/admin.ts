import "server-only";
import { count, desc, eq } from "drizzle-orm";
import { db } from "@/db";
import { courses, articles, services, departments, contactMessages, auditLog } from "@/db/schema";

async function n(q: Promise<{ value: number }[]>) {
  const [row] = await q;
  return row?.value ?? 0;
}

/** Real numbers for the dashboard home */
export async function getDashboardStats() {
  const [coursesTotal, coursesOpen, articlesTotal, servicesTotal, departmentsTotal, unread] = await Promise.all([
    n(db.select({ value: count() }).from(courses)),
    n(db.select({ value: count() }).from(courses).where(eq(courses.registrationOpen, true))),
    n(db.select({ value: count() }).from(articles)),
    n(db.select({ value: count() }).from(services)),
    n(db.select({ value: count() }).from(departments)),
    n(db.select({ value: count() }).from(contactMessages).where(eq(contactMessages.isRead, false))),
  ]);
  return { coursesTotal, coursesOpen, articlesTotal, servicesTotal, departmentsTotal, unread };
}

export const getRecentAudit = (limit = 200) => db.select().from(auditLog).orderBy(desc(auditLog.createdAt)).limit(limit);

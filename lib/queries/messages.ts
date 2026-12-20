import "server-only";
import { count, desc } from "drizzle-orm";
import { db } from "@/db";
import { contactMessages } from "@/db/schema";

export const MESSAGES_PAGE_SIZE = 20;

export async function getMessagesPage(page: number, size = MESSAGES_PAGE_SIZE) {
  const [rows, [{ value: total }]] = await Promise.all([
    db.select().from(contactMessages).orderBy(desc(contactMessages.createdAt)).limit(size).offset((page - 1) * size),
    db.select({ value: count() }).from(contactMessages),
  ]);
  return { items: rows, total };
}

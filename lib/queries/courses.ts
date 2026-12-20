import "server-only";
import { desc, eq } from "drizzle-orm";
import { db } from "@/db";
import { courses, type Course as CourseRow } from "@/db/schema";
import type { Course } from "@/types";
import { imageUrl } from "@/lib/media";

/** Map a DB row to the shape the public UI components already use */
export function toPublicCourse(row: CourseRow): Course {
  return {
    id: row.id,
    title: row.title,
    subtitle: row.subtitle,
    description: row.description,
    instructor: row.instructor,
    date: row.startsOn,
    image: imageUrl(row.imageId),
    category: row.category,
    duration: row.duration,
    isAvailable: row.registrationOpen,
  };
}

export async function getPublishedCourses(): Promise<Course[]> {
  const rows = await db
    .select()
    .from(courses)
    .where(eq(courses.isPublished, true))
    .orderBy(desc(courses.startsOn))
    .limit(100);
  return rows.map(toPublicCourse);
}

export async function getAllCoursesForAdmin(): Promise<CourseRow[]> {
  return db.select().from(courses).orderBy(desc(courses.startsOn)).limit(500);
}

export async function getCourseById(id: string): Promise<CourseRow | undefined> {
  // Guard: invalid uuid strings would make Postgres throw
  if (!/^[0-9a-f-]{36}$/i.test(id)) return undefined;
  const [row] = await db.select().from(courses).where(eq(courses.id, id)).limit(1);
  return row;
}

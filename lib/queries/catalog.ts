import "server-only";
import { asc, count, desc, eq } from "drizzle-orm";
import { db } from "@/db";
import { services, departments, articles, teamMembers, type ServiceRow, type DepartmentRow, type ArticleRow, type TeamMemberRow } from "@/db/schema";
import { imageUrl } from "@/lib/media";
import type { Service, Department, Article } from "@/types";

/* ---------- services ---------- */
const toService = (r: ServiceRow): Service => ({
  id: r.id,
  title: r.title,
  description: r.description,
  icon: r.icon,
  href: r.href || undefined,
});

export async function getPublishedServices(): Promise<Service[]> {
  const rows = await db.select().from(services).where(eq(services.isPublished, true)).orderBy(asc(services.sortOrder), asc(services.createdAt));
  return rows.map(toService);
}
export const getAllServicesForAdmin = () => db.select().from(services).orderBy(asc(services.sortOrder), asc(services.createdAt));
export async function getServiceById(id: string) {
  if (!/^[0-9a-f-]{36}$/i.test(id)) return undefined;
  const [r] = await db.select().from(services).where(eq(services.id, id)).limit(1);
  return r;
}

/* ---------- departments ---------- */
const toDepartment = (r: DepartmentRow): Department => ({
  id: r.id,
  name: r.name,
  description: r.description,
  icon: r.icon,
  href: `/departments/${r.slug}`,
  leader: r.leader,
  membersCount: r.membersCount,
  image: imageUrl(r.imageId) || undefined,
});

export async function getPublishedDepartments(): Promise<Department[]> {
  const [rows, counts, leaders] = await Promise.all([
    db.select().from(departments).where(eq(departments.isPublished, true)).orderBy(asc(departments.sortOrder), asc(departments.createdAt)),
    db.select({ departmentId: teamMembers.departmentId, value: count() }).from(teamMembers).groupBy(teamMembers.departmentId),
    db.select({ departmentId: teamMembers.departmentId, name: teamMembers.name }).from(teamMembers).where(eq(teamMembers.isLeader, true)),
  ]);
  const countBy = new Map(counts.map((c) => [c.departmentId, c.value]));
  const leaderBy = new Map(leaders.map((l) => [l.departmentId, l.name]));
  // The team table is the source of truth; the manual fields are only a fallback for departments without a team yet
  return rows.map((r) => ({
    ...toDepartment(r),
    membersCount: countBy.get(r.id) ?? r.membersCount,
    leader: leaderBy.get(r.id) ?? r.leader,
  }));
}
export async function getDepartmentBySlug(slug: string): Promise<Department | undefined> {
  const [r] = await db.select().from(departments).where(eq(departments.slug, slug)).limit(1);
  return r && r.isPublished ? toDepartment(r) : undefined;
}
export const getAllDepartmentsForAdmin = () => db.select().from(departments).orderBy(asc(departments.sortOrder), asc(departments.createdAt));
export async function getDepartmentById(id: string) {
  if (!/^[0-9a-f-]{36}$/i.test(id)) return undefined;
  const [r] = await db.select().from(departments).where(eq(departments.id, id)).limit(1);
  return r;
}

/* ---------- articles ---------- */
const toArticle = (r: ArticleRow): Article => ({
  id: r.id,
  slug: r.slug,
  title: r.title,
  excerpt: r.excerpt,
  content: r.content,
  author: r.author,
  date: r.publishedAt.toISOString().slice(0, 10),
  image: imageUrl(r.imageId),
  category: r.category,
});

export async function getArticleBySlug(slug: string): Promise<Article | undefined> {
  const [r] = await db.select().from(articles).where(eq(articles.slug, slug)).limit(1);
  return r && r.isPublished ? toArticle(r) : undefined;
}
export const getAllArticlesForAdmin = () => db.select().from(articles).orderBy(desc(articles.publishedAt)).limit(500);
export async function getArticleById(id: string) {
  if (!/^[0-9a-f-]{36}$/i.test(id)) return undefined;
  const [r] = await db.select().from(articles).where(eq(articles.id, id)).limit(1);
  return r;
}

/** Every published article, lightweight (slug + date only). Used by the sitemap: no row cap, no content column. */
export async function getPublishedArticleSlugs() {
  return db
    .select({ slug: articles.slug, publishedAt: articles.publishedAt })
    .from(articles)
    .where(eq(articles.isPublished, true))
    .orderBy(desc(articles.publishedAt));
}

/* ---------- pagination ---------- */
export const ARTICLES_PAGE_SIZE = 10;

export async function getPublishedArticlesPage(page: number, size = ARTICLES_PAGE_SIZE) {
  const where = eq(articles.isPublished, true);
  const [rows, [{ value: total }]] = await Promise.all([
    db.select().from(articles).where(where).orderBy(desc(articles.publishedAt)).limit(size).offset((page - 1) * size),
    db.select({ value: count() }).from(articles).where(where),
  ]);
  return { items: rows.map(toArticle), total };
}

/* ---------- department team ---------- */
export interface PublicMember {
  id: string;
  name: string;
  role: string;
  bio: string[];
  isLeader: boolean;
  imageUrl: string;
  instagram: string;
  telegram: string;
  whatsapp: string;
}

const toMember = (m: TeamMemberRow): PublicMember => ({
  id: m.id,
  name: m.name,
  role: m.role,
  bio: m.bio.split(/\n{2,}/).map((p) => p.trim()).filter(Boolean),
  isLeader: m.isLeader,
  imageUrl: imageUrl(m.imageId),
  instagram: m.instagram,
  telegram: m.telegram,
  whatsapp: m.whatsapp,
});

export async function getTeamForDepartment(departmentId: string) {
  const rows = await db
    .select()
    .from(teamMembers)
    .where(eq(teamMembers.departmentId, departmentId))
    .orderBy(asc(teamMembers.sortOrder), asc(teamMembers.createdAt));
  const all = rows.map(toMember);
  return { leader: all.find((m) => m.isLeader), members: all.filter((m) => !m.isLeader) };
}

export const getMembersForAdmin = (departmentId: string) =>
  db.select().from(teamMembers).where(eq(teamMembers.departmentId, departmentId)).orderBy(desc(teamMembers.isLeader), asc(teamMembers.sortOrder));

export async function getMemberById(id: string) {
  if (!/^[0-9a-f-]{36}$/i.test(id)) return undefined;
  const [r] = await db.select().from(teamMembers).where(eq(teamMembers.id, id)).limit(1);
  return r;
}

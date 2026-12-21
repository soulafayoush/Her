/**
 * Seed the database from the static sample content in lib/data.ts.
 * Safe to re-run: skips what already exists. Run after `npm run db:migrate`.
 */
import { db } from "../db";
import { eq } from "drizzle-orm";
import { courses, articles, services, departments, teamMembers, siteSettings as settingsTable } from "../db/schema";
import {
  courses as sampleCourses,
  articles as sampleArticles,
  services as sampleServices,
  departments as sampleDepartments,
  siteSettings as sampleSettings,
  programmingTeam,
} from "../lib/data";

async function main() {
  // Sample data has 5 identical courses: keep one per distinct title
  const seen = new Set<string>();
  const uniqueCourses = sampleCourses.filter((c) => (seen.has(c.title) ? false : seen.add(c.title)));

  const existing = await db.select({ title: courses.title }).from(courses);
  const have = new Set(existing.map((c) => c.title));

  const toInsert = uniqueCourses
    .filter((c) => !have.has(c.title))
    .map((c) => ({
      title: c.title,
      subtitle: c.subtitle,
      description: c.description,
      instructor: c.instructor,
      category: c.category,
      duration: c.duration,
      startsOn: c.date,
      registrationOpen: c.isAvailable,
    }));
  if (toInsert.length) await db.insert(courses).values(toInsert);

  const articleRows = sampleArticles.map((a) => ({
    slug: `article-${a.id}`,
    title: a.title,
    excerpt: a.excerpt,
    content: a.content,
    author: a.author,
    category: a.category,
  }));
  if (articleRows.length) await db.insert(articles).values(articleRows).onConflictDoNothing({ target: articles.slug });

  // Services / departments: only when the tables are empty (the admin owns them afterwards)
  const [anyService] = await db.select({ id: services.id }).from(services).limit(1);
  if (!anyService) {
    await db.insert(services).values(
      sampleServices.map((sv, i) => ({
        title: sv.title,
        description: sv.description,
        icon: sv.icon,
        href: sv.href ?? "",
        sortOrder: i,
      }))
    );
  }
  const [anyDept] = await db.select({ id: departments.id }).from(departments).limit(1);
  if (!anyDept) {
    await db.insert(departments).values(
      sampleDepartments.map((d, i) => ({
        slug: d.href.split("/").pop() ?? `dept-${i}`,
        name: d.name,
        description: d.description,
        icon: d.icon,
        leader: d.leader ?? "",
        membersCount: d.membersCount ?? 0,
        sortOrder: i,
      }))
    );
  }

  // Programming department team (it used to be a hard-coded page): leader + members, only when the team is empty
  const [prog] = await db.select({ id: departments.id }).from(departments).where(eq(departments.slug, "programming")).limit(1);
  if (prog) {
    const [anyMember] = await db.select({ id: teamMembers.id }).from(teamMembers).where(eq(teamMembers.departmentId, prog.id)).limit(1);
    if (!anyMember) {
      const { leader, members } = programmingTeam;
      await db.insert(teamMembers).values([
        { departmentId: prog.id, name: leader.name, role: leader.role, bio: leader.bio.join("\n\n"), isLeader: true, sortOrder: 0 },
        ...members.map((m, i) => ({ departmentId: prog.id, name: m.name, role: m.role, sortOrder: i + 1 })),
      ]);
    }
  }

  // Contact info: placeholders ("#") become empty so no dead icons show
  const c = sampleSettings.contact;
  const clean = (v?: string) => (v && v !== "#" ? v : "");
  await db
    .insert(settingsTable)
    .values({
      id: "main",
      phone: c.phone,
      email: c.email,
      address: c.address,
      facebook: clean(c.social.facebook),
      facebookGroup: clean(c.social.facebookGroup),
      instagram: clean(c.social.instagram),
      twitter: clean(c.social.twitter),
      telegram: clean(c.social.telegram),
      whatsapp: clean(c.social.whatsapp),
      linkedin: clean(c.social.linkedin),
      youtube: clean(c.social.youtube),
    })
    .onConflictDoNothing({ target: settingsTable.id });

  console.log(`Seeded ${toInsert.length} course(s), ${articleRows.length} article(s) checked.`);
  process.exit(0);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});

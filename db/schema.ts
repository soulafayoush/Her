import { pgTable, text, boolean, timestamp, date, uuid, index, uniqueIndex, integer, bigint, customType } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";

// Postgres bytea <-> Buffer (used for small uploaded images)
const bytea = customType<{ data: Buffer; driverData: Buffer }>({
  dataType() {
    return "bytea";
  },
});

/* ------------------------------------------------------------------ */
/* Better Auth tables                                                  */
/* Hand-written to match Better Auth's core schema. After installing,  */
/* run `npx auth@latest generate` and compare; keep them in sync.      */
/* ------------------------------------------------------------------ */

export const user = pgTable("user", {
  id: text("id").primaryKey(),
  name: text("name").notNull(),
  email: text("email").notNull().unique(),
  emailVerified: boolean("email_verified").notNull().default(false),
  image: text("image"),
  twoFactorEnabled: boolean("two_factor_enabled").default(false),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

export const session = pgTable(
  "session",
  {
    id: text("id").primaryKey(),
    expiresAt: timestamp("expires_at").notNull(),
    token: text("token").notNull().unique(),
    createdAt: timestamp("created_at").notNull().defaultNow(),
    updatedAt: timestamp("updated_at").notNull().defaultNow(),
    ipAddress: text("ip_address"),
    userAgent: text("user_agent"),
    userId: text("user_id")
      .notNull()
      .references(() => user.id, { onDelete: "cascade" }),
  },
  (t) => [index("session_user_id_idx").on(t.userId)]
);

export const account = pgTable(
  "account",
  {
    id: text("id").primaryKey(),
    accountId: text("account_id").notNull(),
    providerId: text("provider_id").notNull(),
    userId: text("user_id")
      .notNull()
      .references(() => user.id, { onDelete: "cascade" }),
    accessToken: text("access_token"),
    refreshToken: text("refresh_token"),
    idToken: text("id_token"),
    accessTokenExpiresAt: timestamp("access_token_expires_at"),
    refreshTokenExpiresAt: timestamp("refresh_token_expires_at"),
    scope: text("scope"),
    password: text("password"),
    createdAt: timestamp("created_at").notNull().defaultNow(),
    updatedAt: timestamp("updated_at").notNull().defaultNow(),
  },
  (t) => [index("account_user_id_idx").on(t.userId)]
);

export const verification = pgTable("verification", {
  id: text("id").primaryKey(),
  identifier: text("identifier").notNull(),
  value: text("value").notNull(),
  expiresAt: timestamp("expires_at").notNull(),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

export const twoFactor = pgTable(
  "two_factor",
  {
    id: text("id").primaryKey(),
    secret: text("secret").notNull(),
    backupCodes: text("backup_codes").notNull(),
    userId: text("user_id")
      .notNull()
      .references(() => user.id, { onDelete: "cascade" }),
    // Newer Better Auth versions track enrollment verification
    verified: boolean("verified").default(true),
    // Brute-force protection on the 2FA code itself (Better Auth >= 1.7)
    failedVerificationCount: integer("failed_verification_count").notNull().default(0),
    lockedUntil: timestamp("locked_until", { withTimezone: true }),
  },
  (t) => [index("two_factor_user_id_idx").on(t.userId)]
);

// Better Auth built-in rate limiter storage (model name must stay "rateLimit")
export const rateLimit = pgTable("rate_limit", {
  id: text("id").primaryKey(),
  key: text("key").notNull().unique(),
  count: integer("count").notNull(),
  lastRequest: bigint("last_request", { mode: "number" }).notNull(),
});

/* ------------------------------------------------------------------ */
/* App tables                                                          */
/* ------------------------------------------------------------------ */

export const media = pgTable("media", {
  id: uuid("id").primaryKey().defaultRandom(),
  mimeType: text("mime_type").notNull(),
  size: integer("size").notNull(),
  data: bytea("data").notNull(),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const courses = pgTable(
  "courses",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    title: text("title").notNull(),
    subtitle: text("subtitle").notNull().default(""),
    description: text("description").notNull(),
    instructor: text("instructor").notNull(),
    category: text("category").notNull().default("ورشة تدريبية"),
    duration: text("duration").notNull().default(""),
    /** Course start date (YYYY-MM-DD) */
    startsOn: date("starts_on", { mode: "string" }).notNull(),
    imageId: uuid("image_id").references(() => media.id, { onDelete: "set null" }),
    registrationOpen: boolean("registration_open").notNull().default(true),
    isPublished: boolean("is_published").notNull().default(true),
    createdAt: timestamp("created_at").notNull().defaultNow(),
    updatedAt: timestamp("updated_at").notNull().defaultNow(),
  },
  (t) => [index("courses_starts_on_idx").on(t.startsOn), index("courses_public_idx").on(t.isPublished, t.startsOn)]
);

export const articles = pgTable("articles", {
  id: uuid("id").primaryKey().defaultRandom(),
  slug: text("slug").notNull().unique(),
  title: text("title").notNull(),
  excerpt: text("excerpt").notNull(),
  content: text("content").notNull(),
  author: text("author").notNull(),
  category: text("category").notNull().default(""),
  imageId: uuid("image_id").references(() => media.id, { onDelete: "set null" }),
  isPublished: boolean("is_published").notNull().default(true),
  publishedAt: timestamp("published_at").notNull().defaultNow(),
  createdAt: timestamp("created_at").notNull().defaultNow(),
}, (t) => [index("articles_public_idx").on(t.isPublished, t.publishedAt)]);

export const contactMessages = pgTable(
  "contact_messages",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    name: text("name").notNull(),
    email: text("email").notNull(),
    message: text("message").notNull(),
    isRead: boolean("is_read").notNull().default(false),
    createdAt: timestamp("created_at").notNull().defaultNow(),
  },
  (t) => [index("contact_messages_created_idx").on(t.createdAt), index("contact_messages_unread_idx").on(t.isRead)]
);

export const services = pgTable("services", {
  id: uuid("id").primaryKey().defaultRandom(),
  title: text("title").notNull(),
  description: text("description").notNull(),
  icon: text("icon").notNull().default("graduation-cap"),
  /** Internal path like /courses; empty = "coming soon" */
  href: text("href").notNull().default(""),
  sortOrder: integer("sort_order").notNull().default(0),
  isPublished: boolean("is_published").notNull().default(true),
  createdAt: timestamp("created_at").notNull().defaultNow(),
}, (t) => [index("services_public_idx").on(t.isPublished, t.sortOrder)]);

export const departments = pgTable("departments", {
  id: uuid("id").primaryKey().defaultRandom(),
  slug: text("slug").notNull().unique(),
  name: text("name").notNull(),
  description: text("description").notNull(),
  icon: text("icon").notNull().default("code"),
  leader: text("leader").notNull().default(""),
  membersCount: integer("members_count").notNull().default(0),
  imageId: uuid("image_id").references(() => media.id, { onDelete: "set null" }),
  sortOrder: integer("sort_order").notNull().default(0),
  isPublished: boolean("is_published").notNull().default(true),
  createdAt: timestamp("created_at").notNull().defaultNow(),
}, (t) => [index("departments_public_idx").on(t.isPublished, t.sortOrder)]);

/** People of a department. At most ONE leader per department (enforced by a partial unique index). */
export const teamMembers = pgTable(
  "team_members",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    departmentId: uuid("department_id")
      .notNull()
      .references(() => departments.id, { onDelete: "cascade" }),
    name: text("name").notNull(),
    role: text("role").notNull().default(""),
    /** Paragraphs separated by a blank line */
    bio: text("bio").notNull().default(""),
    isLeader: boolean("is_leader").notNull().default(false),
    imageId: uuid("image_id").references(() => media.id, { onDelete: "set null" }),
    instagram: text("instagram").notNull().default(""),
    telegram: text("telegram").notNull().default(""),
    whatsapp: text("whatsapp").notNull().default(""),
    sortOrder: integer("sort_order").notNull().default(0),
    createdAt: timestamp("created_at").notNull().defaultNow(),
  },
  (t) => [
    index("team_members_dept_idx").on(t.departmentId, t.sortOrder),
    uniqueIndex("team_members_one_leader_idx").on(t.departmentId).where(sql`${t.isLeader}`),
  ]
);

/** Single-row table (id = "main") */
export const siteSettings = pgTable("site_settings", {
  id: text("id").primaryKey().default("main"),
  phone: text("phone").notNull().default(""),
  email: text("email").notNull().default(""),
  address: text("address").notNull().default(""),
  facebook: text("facebook").notNull().default(""),
  facebookGroup: text("facebook_group").notNull().default(""),
  instagram: text("instagram").notNull().default(""),
  twitter: text("twitter").notNull().default(""),
  telegram: text("telegram").notNull().default(""),
  whatsapp: text("whatsapp").notNull().default(""),
  linkedin: text("linkedin").notNull().default(""),
  youtube: text("youtube").notNull().default(""),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

export const auditLog = pgTable(
  "audit_log",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    userId: text("user_id"),
    userEmail: text("user_email").notNull(),
    action: text("action").notNull(), // create | update | delete | ...
    entity: text("entity").notNull(), // course | article | service ...
    entityId: text("entity_id").notNull().default(""),
    summary: text("summary").notNull().default(""),
    createdAt: timestamp("created_at").notNull().defaultNow(),
  },
  (t) => [index("audit_log_created_idx").on(t.createdAt)]
);

/** Shared limiter for public forms (works across many server instances) */
export const appRateLimits = pgTable("app_rate_limits", {
  key: text("key").primaryKey(),
  count: integer("count").notNull(),
  resetAt: timestamp("reset_at", { withTimezone: true }).notNull(),
});

export type Course = typeof courses.$inferSelect;
export type NewCourse = typeof courses.$inferInsert;
export type ArticleRow = typeof articles.$inferSelect;
export type ContactMessage = typeof contactMessages.$inferSelect;
export type TeamMemberRow = typeof teamMembers.$inferSelect;
export type ServiceRow = typeof services.$inferSelect;
export type DepartmentRow = typeof departments.$inferSelect;
export type SiteSettingsRow = typeof siteSettings.$inferSelect;
export type AuditRow = typeof auditLog.$inferSelect;

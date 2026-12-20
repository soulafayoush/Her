/**
 * Static guard tests: they read the source and fail when someone adds an admin action
 * without an authorization check, or weakens a security setting. No database needed.
 */
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url));
const read = (p: string) => readFileSync(join(root, p), "utf8");

function walk(dir: string, out: string[] = []): string[] {
  for (const name of readdirSync(join(root, dir))) {
    if (name === "node_modules" || name === ".next") continue;
    const rel = join(dir, name);
    if (statSync(join(root, rel)).isDirectory()) walk(rel, out);
    else out.push(rel);
  }
  return out;
}

const adminActionFiles = walk("app/admin").filter((f) => f.endsWith("actions.ts"));

test("there are admin action files to check", () => {
  assert.ok(adminActionFiles.length >= 5, `found ${adminActionFiles.length}`);
});

for (const file of adminActionFiles) {
  test(`${file}: marked "use server" and every exported action calls requireAdmin() before touching the database`, () => {
    const src = read(file);
    assert.match(src, /^"use server";/);

    const parts = src.split(/export async function /).slice(1);
    assert.ok(parts.length > 0, "no exported async functions");

    for (const part of parts) {
      const name = part.slice(0, part.indexOf("("));
      const auth = part.indexOf("requireAdmin()");
      const firstDb = part.search(/\bdb\./);
      assert.ok(auth !== -1, `${name}: missing requireAdmin()`);
      assert.ok(firstDb === -1 || auth < firstDb, `${name}: touches db before requireAdmin()`);
    }
  });
}

test("the admin panel layout enforces requireAdmin()", () => {
  assert.match(read("app/admin/(panel)/layout.tsx"), /await requireAdmin\(\)/);
});

test("middleware protects /admin and keeps only login and 2FA public", () => {
  const src = read("middleware.ts");
  assert.match(src, /matcher:\s*\[\s*"\/admin\/:path\*"/);
  assert.match(src, /\/admin\/login/);
  assert.match(src, /\/admin\/two-factor/);
  assert.doesNotMatch(src, /\/admin\/security/); // needs a real session
});

test("the contact action is rate limited and has a honeypot", () => {
  const src = read("app/actions/contact.ts");
  assert.match(src, /allow\(/);
  assert.match(src, /website/);
});

test("next.config keeps the security headers and no wildcard image hosts", () => {
  const src = read("next.config.ts");
  assert.match(src, /frame-ancestors 'none'/);
  assert.match(src, /Strict-Transport-Security/);
  assert.match(src, /object-src 'none'/);
  assert.doesNotMatch(src, /hostname:\s*"\*\*"/);
});

test("dangerouslySetInnerHTML is only used for the escaped JSON-LD block", () => {
  const hits = walk("app").concat(walk("components")).filter((f) => /\.tsx?$/.test(f) && read(f).includes("dangerouslySetInnerHTML"));
  assert.deepEqual(hits, [join("app", "articles", "[slug]", "page.tsx")]);
});

test("SVG uploads stay refused", () => {
  assert.doesNotMatch(read("lib/image-sniff.ts"), /svg\+xml/);
});

test("public pages are not forced dynamic at the root", () => {
  assert.doesNotMatch(read("app/layout.tsx"), /force-dynamic/);
});

test(".gitignore never ignores the db/ source folder or its migrations", () => {
  const lines = read(".gitignore").split("\n").map((l) => l.trim());
  assert.ok(!lines.includes("db/") && !lines.includes("/db") && !lines.includes("db"), "db/ is ignored");
  assert.ok(!lines.includes(".env.example") && !lines.includes(".env*"), ".env.example must stay tracked");
});

test("the contact action bounds the Resend call (timeout + status check) and sends it after the response", () => {
  const src = read("app/actions/contact.ts");
  assert.match(src, /AbortSignal\.timeout\(/);
  assert.match(src, /res\.ok/);
  assert.match(src, /after\(/);
});

test("the contact action limits per IP, per email and site-wide", () => {
  const src = read("app/actions/contact.ts");
  assert.match(src, /contact:ip:/);
  assert.match(src, /contact:email:/);
  assert.match(src, /contact:global/);
});

test("uploaded images are decoded and re-encoded before storage", () => {
  const src = read("lib/media.ts");
  assert.match(src, /processImage\(/);
});

test("CSP blocks inline event handlers", () => {
  assert.match(read("next.config.ts"), /script-src-attr 'none'/);
});

test("the test script works on Node 22.6+ (type stripping flag) and engines say so", () => {
  const pkg = JSON.parse(read("package.json"));
  assert.match(pkg.scripts.test, /--experimental-strip-types/);
  assert.match(pkg.engines.node, /22\.6/);
});

/* ------------------------------------------------------------------ */
/* Structure / quality guards                                          */
/* ------------------------------------------------------------------ */

const sourceFiles = () => walk("app").concat(walk("components")).filter((f) => /\.tsx?$/.test(f));

test("Server Components never import client-only React hooks (files without \"use client\")", () => {
  const clientOnly = ["useState", "useEffect", "useLayoutEffect", "useReducer", "useRef", "useContext", "useTransition", "useDeferredValue", "useImperativeHandle", "useInsertionEffect", "useSyncExternalStore", "useOptimistic", "useActionState", "useFormStatus"];
  const offenders: string[] = [];
  for (const f of sourceFiles()) {
    const src = read(f);
    if (/^\s*["']use client["']/m.test(src.split("\n").slice(0, 5).join("\n"))) continue;
    for (const m of src.matchAll(/import\s*\{([^}]*)\}\s*from\s*["']react(?:-dom)?["']/g)) {
      const used = m[1].split(",").map((s) => s.trim().split(/\s+as\s+/)[0]);
      const bad = used.filter((h) => clientOnly.includes(h));
      if (bad.length) offenders.push(`${f}: ${bad.join(", ")}`);
    }
  }
  assert.deepEqual(offenders, []);
});

test("a dynamic [slug] route is never shadowed by a static sibling page", () => {
  const shadows: string[] = [];
  for (const f of walk("app")) {
    if (!f.endsWith(join("[slug]", "page.tsx"))) continue;
    const parent = join(f, "..", "..");
    for (const sibling of readdirSync(join(root, parent))) {
      const rel = join(parent, sibling);
      if (sibling.startsWith("[") || !statSync(join(root, rel)).isDirectory()) continue;
      if (readdirSync(join(root, rel)).includes("page.tsx")) shadows.push(rel);
    }
  }
  assert.deepEqual(shadows, []);
});

test("the sitemap lists every article (not the capped page list)", () => {
  const src = read("app/sitemap.ts");
  assert.match(src, /getPublishedArticleSlugs/);
  assert.doesNotMatch(src, /getPublishedArticles\b/);
});

test("the admin messages list is paginated", () => {
  assert.match(read("app/admin/(panel)/messages/page.tsx"), /getMessagesPage/);
});

test("no hard-coded fake counters or dead '#' links in the UI", () => {
  const offenders: string[] = [];
  for (const f of sourceFiles()) {
    const src = read(f);
    if (/<span[^>]*>\s*32\s*<\/span>/.test(src)) offenders.push(`${f}: fake counter`);
    if (/href=["']#["']/.test(src)) offenders.push(`${f}: href="#"`);
  }
  assert.deepEqual(offenders, []);
});

test("a department can have only one leader (partial unique index)", () => {
  assert.match(read("db/schema.ts"), /team_members_one_leader_idx/);
});

test("dates and links in admin forms use the shared validators", () => {
  for (const f of ["app/admin/(panel)/courses/actions.ts", "app/admin/(panel)/articles/actions.ts"]) assert.match(read(f), /isRealDate/);
  assert.match(read("app/admin/(panel)/services/actions.ts"), /isInternalPath/);
});

test("every create/update action cleans up its uploaded image when the database write fails", () => {
  for (const f of adminActionFiles) {
    const src = read(f);
    if (!src.includes("resolveImageChange")) continue;
    assert.match(src, /finishImageChange\([^)]*false\)/, `${f}: no cleanup on failure`);
  }
});

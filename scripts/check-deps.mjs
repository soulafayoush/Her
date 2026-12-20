/**
 * Dependency reproducibility gate (runs in CI before `npm ci`):
 *  1. package-lock.json must exist
 *  2. no "latest" / "*" ranges in package.json
 *  3. the lockfile root must list exactly the same ranges as package.json
 */
import { readFileSync, existsSync } from "node:fs";
import { join } from "node:path";

const root = process.argv[2] ?? process.cwd();
const errors = [];

const pkg = JSON.parse(readFileSync(join(root, "package.json"), "utf8"));
const all = { ...(pkg.dependencies ?? {}), ...(pkg.devDependencies ?? {}) };

for (const [name, range] of Object.entries(all)) {
  if (range === "latest" || range === "*") errors.push(`${name}: unpinned range "${range}" (run npm run deps:pin)`);
}

const lockPath = join(root, "package-lock.json");
if (!existsSync(lockPath)) {
  errors.push("package-lock.json is missing (run npm install and commit it)");
} else {
  const lock = JSON.parse(readFileSync(lockPath, "utf8"));
  const rootEntry = lock.packages?.[""] ?? {};
  const locked = { ...(rootEntry.dependencies ?? {}), ...(rootEntry.devDependencies ?? {}) };
  for (const [name, range] of Object.entries(all)) {
    if (!(name in locked)) errors.push(`${name}: in package.json but not in package-lock.json`);
    else if (locked[name] !== range) errors.push(`${name}: package.json says ${range}, lockfile says ${locked[name]}`);
  }
  for (const name of Object.keys(locked)) {
    if (!(name in all)) errors.push(`${name}: in package-lock.json but not in package.json`);
  }
}

if (errors.length) {
  console.error("Dependency check failed:\n - " + errors.join("\n - "));
  process.exit(1);
}
console.log("Dependencies OK: lockfile present, pinned and in sync.");

/**
 * Replace every "latest" range in package.json with ^<installed version>.
 * Run once right after the first successful `npm install`, then commit package.json and package-lock.json.
 *   npm run deps:pin
 */
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { join } from "node:path";

const root = process.argv[2] ?? process.cwd();
const pkgPath = join(root, "package.json");
const pkg = JSON.parse(readFileSync(pkgPath, "utf8"));

let changed = 0;
const missing = [];
for (const section of ["dependencies", "devDependencies"]) {
  for (const [name, range] of Object.entries(pkg[section] ?? {})) {
    if (range !== "latest") continue;
    const installed = join(root, "node_modules", name, "package.json");
    if (!existsSync(installed)) {
      missing.push(name);
      continue;
    }
    const { version } = JSON.parse(readFileSync(installed, "utf8"));
    pkg[section][name] = `^${version}`;
    changed++;
    console.log(`${name}: latest -> ^${version}`);
  }
}

if (missing.length) {
  console.error(`Not installed yet (run npm install first): ${missing.join(", ")}`);
  process.exit(1);
}
writeFileSync(pkgPath, JSON.stringify(pkg, null, 2) + "\n");
console.log(changed ? `Pinned ${changed} dependencies. Now run npm install and commit both files.` : "Nothing to pin.");

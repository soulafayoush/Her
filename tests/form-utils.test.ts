import { test } from "node:test";
import assert from "node:assert/strict";
import { slugify, isUuid, isUniqueViolation, toErrors } from "../lib/form-utils.ts";

test("slugify keeps Arabic letters and joins words with dashes", () => {
  assert.equal(slugify("قسم الترجمة"), "قسم-الترجمة");
  assert.equal(slugify("  Hello,   World!  "), "hello-world");
});

test("slugify never returns an empty slug and caps the length", () => {
  assert.match(slugify("!!!"), /^item-[a-z0-9]+$/);
  assert.ok(slugify("a".repeat(500)).length <= 80);
});

test("slugify strips path and query characters", () => {
  assert.doesNotMatch(slugify("../admin?x=1#y"), /[./?#=]/);
});

test("isUuid accepts uuids and rejects anything else", () => {
  assert.equal(isUuid("3f2c1d7e-8b1a-4c3e-9a55-0f6e2b7d1c11"), true);
  assert.equal(isUuid("1; DROP TABLE courses"), false);
  assert.equal(isUuid(""), false);
});

test("isUniqueViolation finds code 23505 directly or inside cause", () => {
  assert.equal(isUniqueViolation({ code: "23505" }), true);
  assert.equal(isUniqueViolation({ cause: { code: "23505" } }), true);
  assert.equal(isUniqueViolation({ code: "23503" }), false);
  assert.equal(isUniqueViolation(null), false);
});

test("toErrors keeps the first message per field", () => {
  const out = toErrors([
    { path: ["title"], message: "first" },
    { path: ["title"], message: "second" },
    { path: ["startsOn"], message: "bad date" },
  ]);
  assert.deepEqual(out, { title: "first", startsOn: "bad date" });
});

import { isRealDate, isInternalPath, isHttpUrl } from "../lib/form-utils.ts";

test("isRealDate rejects impossible dates that only look right", () => {
  assert.equal(isRealDate("2026-12-19"), true);
  assert.equal(isRealDate("2024-02-29"), true); // leap day
  assert.equal(isRealDate("2024-02-31"), false);
  assert.equal(isRealDate("2025-02-29"), false); // not a leap year
  assert.equal(isRealDate("2026-13-01"), false);
  assert.equal(isRealDate("2026-00-10"), false);
  assert.equal(isRealDate("0001-01-01"), false);
  assert.equal(isRealDate("2026-1-5"), false);
  assert.equal(isRealDate(""), false);
});

test("isInternalPath blocks protocol-relative and external links", () => {
  for (const ok of ["/courses", "/articles/page/2", "/a?x=1#y", "/"]) assert.equal(isInternalPath(ok), true, ok);
  for (const bad of ["//evil.com", "/\\evil.com", "https://evil.com", "javascript:alert(1)", "/a b", "courses", ""])
    assert.equal(isInternalPath(bad), false, bad);
});

test("isHttpUrl accepts only absolute http(s) URLs", () => {
  assert.equal(isHttpUrl("https://t.me/laha"), true);
  assert.equal(isHttpUrl("http://example.org/a?b=1"), true);
  for (const bad of ["javascript:alert(1)", "data:text/html,<script>", "ftp://x.org", "//x.org", "https://", "https://a b.org", "t.me/laha", ""])
    assert.equal(isHttpUrl(bad), false, bad);
});

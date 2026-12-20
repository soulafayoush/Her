import { test } from "node:test";
import assert from "node:assert/strict";
import { parseAdminEmails, isEmailAllowed } from "../lib/admin-email.ts";

test("parses, trims and lowercases the allowlist", () => {
  assert.deepEqual(parseAdminEmails(" A@x.org , b@X.org ,, "), ["a@x.org", "b@x.org"]);
  assert.deepEqual(parseAdminEmails(undefined), []);
});

test("matching is case-insensitive", () => {
  assert.equal(isEmailAllowed("A@X.org", ["a@x.org"]), true);
});

test("fails closed: empty list, empty or missing email never pass", () => {
  assert.equal(isEmailAllowed("a@x.org", []), false);
  assert.equal(isEmailAllowed("", ["a@x.org"]), false);
  assert.equal(isEmailAllowed(null, ["a@x.org"]), false);
  assert.equal(isEmailAllowed(undefined, [""]), false);
});

test("a similar-looking address is not allowed", () => {
  assert.equal(isEmailAllowed("a@x.org.evil.com", ["a@x.org"]), false);
  assert.equal(isEmailAllowed("evil+a@x.org", ["a@x.org"]), false);
});

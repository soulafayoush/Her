/**
 * Create (or register) an admin account.
 *
 *   ADMIN_NAME="راما" ADMIN_EMAIL=you@example.com ADMIN_INITIAL_PASSWORD='long-random-pass' npm run admin:create
 *
 * The email must be listed in ADMIN_EMAILS. Delete the password from your shell history afterwards.
 */
process.env.AUTH_SCRIPT = "1";

async function main() {
  const { auth, isAdminEmail } = await import("../lib/auth");

  const name = process.env.ADMIN_NAME ?? "Admin";
  const email = process.env.ADMIN_EMAIL ?? "";
  const password = process.env.ADMIN_INITIAL_PASSWORD ?? "";

  if (!email || !password) throw new Error("Set ADMIN_EMAIL and ADMIN_INITIAL_PASSWORD");
  if (!isAdminEmail(email)) throw new Error("This email is not in ADMIN_EMAILS");
  if (password.length < 12) throw new Error("Password must be at least 12 characters");

  await auth.api.signUpEmail({ body: { name, email, password } });
  console.log(`Admin created: ${email}`);
  process.exit(0);
}

main().catch((err) => {
  console.error(err instanceof Error ? err.message : err);
  process.exit(1);
});

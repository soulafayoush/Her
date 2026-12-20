import { test, expect } from "@playwright/test";

const publicPages = ["/", "/about", "/courses", "/services", "/departments", "/articles", "/contact", "/join"];

for (const path of publicPages) {
  test(`public page ${path} loads and has the site navigation`, async ({ page }) => {
    const res = await page.goto(path);
    expect(res?.status()).toBe(200);
    await expect(page.getByRole("navigation", { name: "التنقل الرئيسي" })).toBeVisible();
  });
}

test("health endpoint reports the database is reachable", async ({ request }) => {
  const res = await request.get("/api/health");
  expect(res.status()).toBe(200);
  expect(await res.json()).toEqual({ status: "ok" });
});

test("unknown article slug is a 404", async ({ request }) => {
  const res = await request.get("/articles/this-does-not-exist");
  expect(res.status()).toBe(404);
});

test("security headers are present", async ({ request }) => {
  const res = await request.get("/");
  expect(res.headers()["content-security-policy"]).toContain("frame-ancestors 'none'");
  expect(res.headers()["x-content-type-options"]).toBe("nosniff");
});

test("/admin redirects visitors without a session to the login page", async ({ page }) => {
  await page.goto("/admin");
  await expect(page).toHaveURL(/\/admin\/login$/);
  await expect(page.getByLabel("الإيميل")).toBeVisible();
});

test("admin pages and actions are not reachable anonymously", async ({ request }) => {
  for (const path of ["/admin/courses", "/admin/messages", "/admin/audit", "/admin/security"]) {
    const res = await request.get(path, { maxRedirects: 0 });
    expect([302, 307, 308]).toContain(res.status());
    expect(res.headers()["location"]).toContain("/admin/login");
  }
});

test("contact form rejects an invalid email with a field error", async ({ page }) => {
  await page.goto("/contact");
  await page.getByLabel("الاسم").fill("اختبار");
  await page.getByLabel("الإيميل").fill("not-an-email");
  await page.getByLabel("الرسالة").fill("رسالة اختبار قصيرة");
  await page.getByRole("button", { name: "إرسال" }).click();
  await expect(page.getByText("الرجاء إدخال بريد إلكتروني صحيح.")).toBeVisible();
});

# مبادرة لها

موقع المبادرة ولوحة التحكم. Next.js (App Router) + PostgreSQL (Drizzle) + Better Auth.

## التشغيل المحلي
راجعي `CHANGES.md` للخطوات الكاملة. باختصار:

```bash
cp .env.example .env      # املئي DATABASE_URL و BETTER_AUTH_SECRET و ADMIN_EMAILS
npm install
npm run deps:pin          # مرة واحدة: يثبّت إصدارات latest ثم npm install والتزمي بالقفل
npm run db:generate && npm run db:migrate && npm run db:seed
npm run admin:create      # (انظري CHANGES.md للمتغيرات)
npm run dev
```

## الأوامر
| الأمر | الوظيفة |
|---|---|
| `npm test` | اختبارات الوحدة وحراسة الأمان (Node 22.6+) |
| `npm run typecheck` | فحص TypeScript |
| `npm run test:e2e` | اختبارات المتصفح (بعد `npm run build`) |
| `npm run deps:check` | يتأكد أن القفل موجود ومتوافق وبلا `latest` |
| `npm run db:cleanup` | ينظف الجداول المتضخمة (يعمل أسبوعياً في GitHub Actions) |

## بنية المشروع
```
app/                 المسارات (عامة، admin، api)
  admin/(panel)/     صفحات اللوحة + actions.ts لكل نطاق (الدورات، المقالات، الخدمات، الأقسام وفريق كل قسم، الرسائل)
  actions/           Server Actions العامة (نموذج التواصل)
components/          واجهة المستخدم (sections, admin, layout, ui)
db/                  schema.ts, index.ts, migrations/   (يجب التزام migrations)
lib/                 منطق مشترك: auth, dal (الصلاحيات), media, rate-limit, queries/
scripts/             seed, create-admin, cleanup, pin/check-deps
tests/  e2e/         الاختبارات
```

## قواعد لا تُكسر
1. كل Server Action في `app/admin` يبدأ بـ `await requireAdmin()` (اختبار الحراسة يفشل إن نسيتِ).
2. لا تُعدّلي `db/schema.ts` دون `npm run db:generate` والتزام الملف الناتج (CI يفحص).
3. لا تُضيفي اعتمادية بنطاق `latest`.

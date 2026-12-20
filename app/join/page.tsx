import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { AppLink } from "@/components/ui/AppLink";
import { getPublishedDepartments } from "@/lib/queries/catalog";

export const metadata: Metadata = {
  title: "انضمي إلينا",
  description: "انضمي إلى فريق مبادرة لها التطوعي وشاركينا في تمكين المرأة. تعرّفي على الأقسام وطريقة التقديم.",
  alternates: { canonical: "/join" },
  openGraph: {
    title: "انضمي إلينا | لها",
    description: "انضمي إلى فريق مبادرة لها التطوعي.",
    url: "/join",
    type: "website",
    images: [{ url: "/logo.png", width: 512, height: 487, alt: "لها" }],
  },
};

// ISR: static HTML refreshed hourly and on demand when the admin saves
export const revalidate = 3600;

export default async function JoinPage() {
  const departments = await getPublishedDepartments();
  return (
    <>
      <Navbar />
      <main>
        <section className="bg-white py-12 md:py-16">
          <div className="container-brand max-w-3xl text-center">
            <h1 className="text-3xl md:text-5xl font-bold text-brand-purple mb-4">انضمي إلى فريق لها</h1>
            <p className="text-gray-600 leading-relaxed">
              لها مبادرة تطوعية، ونرحّب بكل من تحب أن تشاركنا بمهاراتها. اختاري القسم الذي يناسبك ثم راسلينا وسنتواصل معك.
            </p>
          </div>
        </section>

        <section className="bg-brand-purple/5 py-12">
          <div className="container-brand max-w-3xl">
            <h2 className="text-xl font-bold text-brand-dark mb-6">الأقسام المتاحة</h2>
            <ul className="space-y-4">
              {departments.map((d) => (
                <li key={d.id} className="bg-white rounded-2xl p-5 shadow-sm">
                  <h3 className="font-bold text-brand-purple mb-1">{d.name}</h3>
                  <p className="text-sm text-gray-600 leading-relaxed">{d.description}</p>
                </li>
              ))}
            </ul>
            <div className="text-center mt-10">
              <AppLink href="/contact" className="btn-primary">
                راسلينا للتقديم
              </AppLink>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

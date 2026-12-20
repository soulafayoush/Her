import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DepartmentView } from "@/components/pages/DepartmentView";
import { getDepartmentBySlug, getTeamForDepartment } from "@/lib/queries/catalog";

type Params = Promise<{ slug: string }>;

// ISR: static HTML refreshed hourly and on demand when the admin saves
export const revalidate = 3600;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params;
  const dept = await getDepartmentBySlug(slug);
  if (!dept) return {};
  return {
    title: dept.name,
    description: dept.description,
    alternates: { canonical: `/departments/${slug}` },
    openGraph: {
      title: `${dept.name} | لها`,
      description: dept.description,
      url: `/departments/${slug}`,
      type: "website",
      images: [{ url: dept.image || "/logo.png" }],
    },
  };
}

export default async function DepartmentPage({ params }: { params: Params }) {
  const { slug } = await params;
  const dept = await getDepartmentBySlug(slug);
  if (!dept) return notFound();
  const { leader, members } = await getTeamForDepartment(dept.id);
  return <DepartmentView dept={dept} leader={leader} members={members} />;
}

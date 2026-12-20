import { notFound } from "next/navigation";
import { AdminTopBar } from "@/components/admin/AdminTopBar";
import { DepartmentForm } from "@/components/admin/DepartmentForm";
import { getDepartmentById } from "@/lib/queries/catalog";
import { updateDepartment } from "../actions";

export default async function EditDepartmentPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const department = await getDepartmentById(id);
  if (!department) return notFound();
  return (
    <div>
      <AdminTopBar breadcrumb="الأقسام / تعديل قسم" />
      <DepartmentForm action={updateDepartment.bind(null, department.id)} department={department} submitLabel="حفظ التعديلات" />
    </div>
  );
}

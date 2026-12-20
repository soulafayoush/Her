import { AdminTopBar } from "@/components/admin/AdminTopBar";
import { DepartmentForm } from "@/components/admin/DepartmentForm";
import { createDepartment } from "../actions";

export default function NewDepartmentPage() {
  return (
    <div>
      <AdminTopBar breadcrumb="الأقسام / إضافة قسم" />
      <DepartmentForm action={createDepartment} submitLabel="إضافة القسم" />
    </div>
  );
}

import { AdminTopBar } from "@/components/admin/AdminTopBar";
import { ServiceForm } from "@/components/admin/ServiceForm";
import { createService } from "../actions";

export default function NewServicePage() {
  return (
    <div>
      <AdminTopBar breadcrumb="الخدمات / إضافة خدمة" />
      <ServiceForm action={createService} submitLabel="إضافة الخدمة" />
    </div>
  );
}

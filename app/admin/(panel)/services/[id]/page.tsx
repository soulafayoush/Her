import { notFound } from "next/navigation";
import { AdminTopBar } from "@/components/admin/AdminTopBar";
import { ServiceForm } from "@/components/admin/ServiceForm";
import { getServiceById } from "@/lib/queries/catalog";
import { updateService } from "../actions";

export default async function EditServicePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const service = await getServiceById(id);
  if (!service) return notFound();
  return (
    <div>
      <AdminTopBar breadcrumb="الخدمات / تعديل خدمة" />
      <ServiceForm action={updateService.bind(null, service.id)} service={service} submitLabel="حفظ التعديلات" />
    </div>
  );
}

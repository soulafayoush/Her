import { AdminTopBar } from "@/components/admin/AdminTopBar";
import { CourseForm } from "@/components/admin/CourseForm";
import { createCourse } from "../actions";

export default function AddCoursePage() {
  return (
    <div>
      <AdminTopBar breadcrumb="الخدمات / دورات تدريبية / إضافة دورة" />
      <CourseForm action={createCourse} submitLabel="إضافة الدورة" />
    </div>
  );
}

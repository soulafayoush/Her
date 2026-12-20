import { notFound } from "next/navigation";
import { AdminTopBar } from "@/components/admin/AdminTopBar";
import { CourseForm } from "@/components/admin/CourseForm";
import { getCourseById } from "@/lib/queries/courses";
import { updateCourse } from "../actions";

export default async function EditCoursePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const course = await getCourseById(id);
  if (!course) return notFound();

  return (
    <div>
      <AdminTopBar breadcrumb="الخدمات / دورات تدريبية / تعديل دورة" />
      <CourseForm action={updateCourse.bind(null, course.id)} course={course} submitLabel="حفظ التعديلات" />
    </div>
  );
}

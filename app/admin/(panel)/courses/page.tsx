import { Pencil } from "lucide-react";
import { AdminTopBar } from "@/components/admin/AdminTopBar";
import { DeleteButton } from "@/components/admin/DeleteButton";
import { AppLink } from "@/components/ui/AppLink";
import { getAllCoursesForAdmin } from "@/lib/queries/courses";
import { formatArabicDate } from "@/lib/utils";
import { deleteCourse } from "./actions";

export const dynamic = "force-dynamic";

export default async function AdminCoursesPage() {
  const rows = await getAllCoursesForAdmin();

  return (
    <div>
      <AdminTopBar
        breadcrumb="الخدمات / دورات تدريبية"
        addButtonLabel="إضافة دورة"
        addHref="/admin/courses/new"
      />

      <div className="bg-white rounded-3xl shadow-sm border border-gray-50 overflow-hidden">
        <div className="grid grid-cols-12 gap-2 px-5 py-4 bg-brand-purple-light/10 text-xs font-bold text-brand-dark">
          <div className="col-span-1 text-center">#</div>
          <div className="col-span-4 text-center">اسم الدورة</div>
          <div className="col-span-2 text-center">اسم المدربة</div>
          <div className="col-span-2 text-center">تاريخ الدورة</div>
          <div className="col-span-1 text-center">الحالة</div>
          <div className="col-span-2 text-center">الإجراءات</div>
        </div>

        {rows.length === 0 ? (
          <p className="p-8 text-center text-sm text-gray-500">لا توجد دورات بعد. أضيفي أول دورة.</p>
        ) : (
          <div className="divide-y divide-gray-50">
            {rows.map((course, i) => (
              <div key={course.id} className="grid grid-cols-12 gap-2 px-5 py-4 items-center hover:bg-brand-purple-light/5 transition-colors">
                <div className="col-span-1 text-center text-sm text-gray-500">{i + 1}</div>
                <div className="col-span-4 text-center text-sm font-medium text-brand-dark">{course.title}</div>
                <div className="col-span-2 text-center text-sm text-gray-600">{course.instructor}</div>
                <div className="col-span-2 text-center">
                  <div className="text-xs text-gray-600">{formatArabicDate(course.startsOn)}</div>
                  <div className="text-xs text-gray-400 mt-0.5">{course.duration}</div>
                </div>
                <div className="col-span-1 text-center text-xs">
                  {course.isPublished ? (
                    <span className="text-green-700">منشورة</span>
                  ) : (
                    <span className="text-gray-500">مسودة</span>
                  )}
                </div>
                <div className="col-span-2 flex items-center justify-center gap-2">
                  <AppLink
                    href={`/admin/courses/${course.id}`}
                    ariaLabel="تعديل"
                    className="w-9 h-9 rounded-lg bg-brand-purple-light/15 flex items-center justify-center hover:bg-brand-purple-light/25 transition-colors"
                  >
                    <Pencil className="w-4 h-4 text-brand-purple" />
                  </AppLink>
                  <form action={deleteCourse}>
                    <input type="hidden" name="id" value={course.id} />
                    <DeleteButton label="حذف" confirmMessage={`حذف الدورة «${course.title}» نهائياً؟`} />
                  </form>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

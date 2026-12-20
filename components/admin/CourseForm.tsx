"use client";

import { useActionState } from "react";
import { AppLink } from "@/components/ui/AppLink";
import { Field, ImageField, inputClass, primaryBtn } from "./fields";
import type { CourseFormState } from "@/app/admin/(panel)/courses/actions";
import type { Course } from "@/db/schema";

interface Props {
  action: (prev: CourseFormState, formData: FormData) => Promise<CourseFormState>;
  course?: Course;
  submitLabel: string;
}

export function CourseForm({ action, course, submitLabel }: Props) {
  const [state, formAction, pending] = useActionState(action, { message: "" });
  const e = state.errors ?? {};

  return (
    <form action={formAction} className="bg-white rounded-2xl p-6 md:p-8 shadow-sm border border-gray-50 max-w-3xl space-y-5" noValidate>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Field id="title" label="اسم الدورة" error={e.title}>
          <input id="title" name="title" required defaultValue={course?.title} className={inputClass} />
        </Field>
        <Field id="instructor" label="اسم المدربة" error={e.instructor}>
          <input id="instructor" name="instructor" required defaultValue={course?.instructor} className={inputClass} />
        </Field>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Field id="startsOn" label="تاريخ بدء الدورة" error={e.startsOn}>
          <input id="startsOn" name="startsOn" type="date" required defaultValue={course?.startsOn} className={inputClass} />
        </Field>
        <Field id="duration" label="المدة" error={e.duration}>
          <input id="duration" name="duration" placeholder="مثال: 6 جلسات موزعة على 3 أيام" defaultValue={course?.duration} className={inputClass} />
        </Field>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Field id="subtitle" label="عنوان فرعي" error={e.subtitle}>
          <input id="subtitle" name="subtitle" defaultValue={course?.subtitle} className={inputClass} />
        </Field>
        <Field id="category" label="التصنيف" error={e.category}>
          <input id="category" name="category" defaultValue={course?.category ?? "ورشة تدريبية"} className={inputClass} />
        </Field>
      </div>

      <Field id="description" label="وصف الدورة" error={e.description}>
        <textarea id="description" name="description" rows={6} required defaultValue={course?.description} className={`${inputClass} resize-none`} />
      </Field>

      <ImageField currentUrl={course?.imageId ? `/api/media/${course.imageId}` : undefined} error={e.image} />

      <div className="flex flex-wrap gap-6">
        <label className="flex items-center gap-2 text-sm">
          <input type="checkbox" name="registrationOpen" defaultChecked={course?.registrationOpen ?? true} /> التسجيل مفتوح
        </label>
        <label className="flex items-center gap-2 text-sm">
          <input type="checkbox" name="isPublished" defaultChecked={course?.isPublished ?? true} /> منشورة في الموقع
        </label>
      </div>

      {state.message && <p role="alert" className="text-sm text-red-600">{state.message}</p>}

      <div className="flex items-center gap-3 pt-2">
        <button type="submit" disabled={pending} className={primaryBtn}>{pending ? "جارٍ الحفظ..." : submitLabel}</button>
        <AppLink href="/admin/courses" className="px-8 py-2.5 bg-white text-brand-purple text-sm font-medium rounded-full border border-brand-purple/20 hover:bg-brand-purple/5 transition-all">إلغاء</AppLink>
      </div>
    </form>
  );
}

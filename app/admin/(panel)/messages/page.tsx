import { AdminTopBar } from "@/components/admin/AdminTopBar";
import { DeleteButton } from "@/components/admin/DeleteButton";
import { notFound } from "next/navigation";
import { Pagination } from "@/components/sections/Pagination";
import { getMessagesPage, MESSAGES_PAGE_SIZE } from "@/lib/queries/messages";
import { markMessageRead, deleteMessage } from "./actions";

export const dynamic = "force-dynamic";

export default async function AdminMessagesPage({ searchParams }: { searchParams: Promise<{ page?: string }> }) {
  const { page: raw } = await searchParams;
  const page = /^\d{1,4}$/.test(raw ?? "1") ? Math.max(1, Number(raw ?? 1)) : 1;
  const { items: rows, total } = await getMessagesPage(page);
  const totalPages = Math.max(1, Math.ceil(total / MESSAGES_PAGE_SIZE));
  if (page > totalPages) return notFound();

  return (
    <div>
      <AdminTopBar title="الرسائل" />

      {rows.length === 0 ? (
        <p className="bg-white rounded-2xl p-8 text-center text-sm text-gray-500">لا توجد رسائل بعد.</p>
      ) : (
        <ul className="space-y-4 max-w-3xl">
          {rows.map((m) => (
            <li
              key={m.id}
              className={`bg-white rounded-2xl p-5 shadow-sm border ${m.isRead ? "border-gray-50" : "border-brand-purple/30"}`}
            >
              <div className="flex items-start justify-between gap-3 mb-2">
                <div>
                  <p className="text-sm font-bold text-brand-dark">{m.name}</p>
                  <a href={`mailto:${m.email}`} dir="ltr" className="text-xs text-brand-purple hover:underline">
                    {m.email}
                  </a>
                </div>
                <time className="text-xs text-gray-400" dateTime={m.createdAt.toISOString()}>
                  {m.createdAt.toLocaleString("ar-EG", { timeZone: "Asia/Damascus" })}
                </time>
              </div>
              {/* React escapes text: safe to render user content; whitespace kept for line breaks */}
              <p className="text-sm text-gray-700 leading-relaxed whitespace-pre-wrap">{m.message}</p>
              <div className="flex items-center gap-2 mt-4">
                {!m.isRead && (
                  <form action={markMessageRead}>
                    <input type="hidden" name="id" value={m.id} />
                    <button type="submit" className="px-4 py-1.5 text-xs font-medium rounded-full bg-brand-purple text-white hover:bg-brand-purple/90">
                      تعليم كمقروءة
                    </button>
                  </form>
                )}
                <form action={deleteMessage}>
                  <input type="hidden" name="id" value={m.id} />
                  <DeleteButton label="حذف الرسالة" confirmMessage="حذف هذه الرسالة نهائياً؟" />
                </form>
              </div>
            </li>
          ))}
        </ul>
      )}

      <Pagination current={page} total={totalPages} basePath="/admin/messages" mode="query" />
    </div>
  );
}

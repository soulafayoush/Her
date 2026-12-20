// Admin navigation only. All numbers and content now come from the database.

export const sidebarItems = [
  { label: "الرئيسية", href: "/admin", icon: "home" },
  { label: "الخدمات", href: "/admin/services", icon: "briefcase" },
  { label: "الأقسام", href: "/admin/departments", icon: "list" },
  { label: "معلومات التواصل", href: "/admin/contact", icon: "phone" },
  { label: "الدورات", href: "/admin/courses", icon: "document" },
  { label: "المقالات", href: "/admin/articles", icon: "document" },
  { label: "الرسائل", href: "/admin/messages", icon: "mail" },
  { label: "سجل التدقيق", href: "/admin/audit", icon: "list" },
  { label: "الأمان", href: "/admin/security", icon: "users" },
];

// Basic auth has no logout; link back to the public site instead
export const logoutItem = { label: "العودة للموقع", href: "/", icon: "logout" };

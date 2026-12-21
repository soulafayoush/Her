// ===== Shared Type Definitions =====
// These types are used across the entire application to ensure consistency

export interface NavItem {
  label: string;
  href: string;
  children?: NavItem[];
}

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
  image?: string;
  /** Omit when the service has no page yet (card shows "قريباً") */
  href?: string;
}

export interface Article {
  id: string;
  /** URL slug (articles from the database). Static sample data has none. */
  slug?: string;
  title: string;
  excerpt: string;
  content: string;
  author: string;
  date: string;
  image: string;
  category: string;
}

export interface Course {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  instructor: string;
  date: string;
  image: string;
  category: string;
  duration: string;
  isAvailable: boolean;
}

export interface Stat {
  id: string;
  value: string;
  label: string;
  icon?: string;
}

export interface ContactInfo {
  phone: string;
  email: string;
  address: string;
  social: {
    facebook?: string;
    /** Facebook group (مجموعة الفيسبوك) */
    facebookGroup?: string;
    instagram?: string;
    twitter?: string;
    telegram?: string;
    whatsapp?: string;
    linkedin?: string;
    youtube?: string;
  };
}

export interface SiteSettings {
  brandName: string;
  logo: string;
  tagline: string;
  contact: ContactInfo;
}

export interface Department {
  /** Cover image URL (uploaded in the admin) */
  image?: string;
  id: string;
  name: string;
  description: string;
  icon: string;
  href: string;
  leader: string;
  membersCount: number;
}

export interface DepartmentMember {
  name: string;
  role: string;
}

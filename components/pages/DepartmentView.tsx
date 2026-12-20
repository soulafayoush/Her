import Image from "next/image";
import { Code, Film, Heart, Instagram, Languages, MessageCircle, Send, Sparkles, User } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { AppLink } from "@/components/ui/AppLink";
import { SocialLink } from "@/components/ui/SocialLink";
import type { Department } from "@/types";
import type { PublicMember } from "@/lib/queries/catalog";

const icons = { code: Code, languages: Languages, film: Film } as const;

function Avatar({ member, size }: { member: PublicMember; size: "lg" | "md" }) {
  return (
    <div className="relative w-full aspect-square bg-gradient-to-br from-brand-purple-light/20 to-brand-cyan-light/20 flex items-center justify-center">
      {member.imageUrl ? (
        <Image src={member.imageUrl} alt={member.name} fill sizes="(min-width: 768px) 25vw, 60vw" className="object-cover" />
      ) : (
        <User className={`${size === "lg" ? "w-24 h-24" : "w-20 h-20"} text-brand-purple/35`} aria-hidden="true" />
      )}
    </div>
  );
}

function MemberLinks({ member }: { member: PublicMember }) {
  const cls = "w-10 h-10 rounded-full bg-brand-purple/10 flex items-center justify-center hover:bg-brand-purple/20 transition-colors";
  return (
    <div className="flex items-center gap-3">
      <SocialLink href={member.whatsapp} ariaLabel={`واتساب ${member.name}`} className={cls}><MessageCircle className="w-4 h-4 text-brand-purple" /></SocialLink>
      <SocialLink href={member.instagram} ariaLabel={`إنستغرام ${member.name}`} className={cls}><Instagram className="w-4 h-4 text-brand-purple" /></SocialLink>
      <SocialLink href={member.telegram} ariaLabel={`تيليجرام ${member.name}`} className={cls}><Send className="w-4 h-4 text-brand-purple" /></SocialLink>
    </div>
  );
}

/** One page for every department: its info, its leader and its team (all from the database). */
export function DepartmentView({ dept, leader, members }: { dept: Department; leader?: PublicMember; members: PublicMember[] }) {
  const Icon = icons[dept.icon as keyof typeof icons] ?? Code;

  return (
    <>
      <Navbar />

      {/* Hero */}
      <section className="bg-white py-8 md:py-12">
        <div className="container-brand">
          <div className="relative w-full h-56 md:h-80 rounded-3xl overflow-hidden bg-gradient-to-br from-brand-purple-light/20 to-brand-cyan-light/20 shadow-lg flex items-center justify-center">
            {dept.image ? (
              <Image src={dept.image} alt={dept.name} fill priority sizes="(min-width: 1024px) 1100px, 100vw" className="object-cover" />
            ) : (
              <Icon className="w-24 h-24 text-brand-purple/40" aria-hidden="true" />
            )}
          </div>
          <div className="text-center mt-8">
            <div className="flex items-center justify-center gap-2 mb-3">
              <h1 className="text-2xl md:text-4xl font-bold text-brand-purple">{dept.name}</h1>
              <Heart className="w-6 h-6 text-brand-cyan fill-brand-cyan" aria-hidden="true" />
            </div>
            <p className="max-w-2xl mx-auto text-gray-600 text-sm md:text-base leading-relaxed">{dept.description}</p>
          </div>
        </div>
      </section>

      {/* Leader */}
      {leader && (
        <section className="section-padding bg-white border-t border-brand-purple/10">
          <div className="container-brand max-w-4xl mx-auto">
            <h2 className="text-xl md:text-2xl font-bold text-brand-purple mb-8 text-center md:text-right">قائدة القسم</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
              <div className="bg-white rounded-3xl shadow-lg border border-brand-purple/10 overflow-hidden">
                <Avatar member={leader} size="lg" />
                <div className="p-4 text-center">
                  <h3 className="text-lg font-bold text-brand-dark">{leader.name}</h3>
                  {leader.role && <p className="text-xs text-brand-purple">{leader.role}</p>}
                </div>
              </div>
              <div className="md:col-span-2 space-y-3">
                {leader.bio.map((line, i) => (
                  <p key={i} className="text-sm text-gray-600 leading-relaxed">{line}</p>
                ))}
                <div className="pt-4"><MemberLinks member={leader} /></div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Members */}
      {members.length > 0 && (
        <section className="section-padding bg-gradient-to-b from-white to-brand-purple-light/5 border-t border-brand-purple/10">
          <div className="container-brand">
            <h2 className="text-xl md:text-2xl font-bold text-brand-purple mb-10 text-center">أعضاء الفريق</h2>
            <ul className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
              {members.map((m) => (
                <li key={m.id} className="bg-white rounded-3xl shadow-md border border-brand-purple/10 overflow-hidden hover:shadow-lg transition-shadow">
                  <Avatar member={m} size="md" />
                  <div className="p-4 text-center space-y-2">
                    <h3 className="text-base font-bold text-brand-dark">{m.name}</h3>
                    {m.role && <p className="text-xs text-brand-purple">{m.role}</p>}
                    <div className="flex justify-center"><MemberLinks member={m} /></div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* Join CTA */}
      <section className="relative overflow-hidden py-16 md:py-24">
        <div className="absolute inset-0 bg-gradient-to-br from-brand-purple-light/60 via-brand-purple-light/40 to-brand-cyan-light/60" />
        <Sparkles className="absolute top-12 right-20 w-6 h-6 text-white/60" aria-hidden="true" />
        <div className="container-brand relative z-10 text-center">
          <h2 className="text-2xl md:text-4xl font-bold mb-4">
            <span className="text-white">كوني جزءاً من عائلة</span> <span className="text-brand-cyan">لها</span>
          </h2>
          <p className="text-white/90 text-sm md:text-base max-w-xl mx-auto mb-8">
            هل تملكين مهارات تناسب «{dept.name}»؟ يمكنك الآن أن تكوني جزءاً من فريقنا التطوعي.
          </p>
          <AppLink href="/join" className="inline-flex items-center justify-center px-8 py-3 bg-brand-purple text-white font-medium rounded-full hover:bg-brand-purple/90 transition-colors">
            انضمّي لنا
          </AppLink>
        </div>
      </section>

      <Footer />
    </>
  );
}

import Image from "next/image";
import { ArrowDown, ArrowUpRight, Layers3, Users, CalendarDays, Monitor } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";

export function Hero() {
  const locale = useLocale();
  const t = useTranslations("Home.hero");
  return (
    <section className="relative min-h-[680px] overflow-hidden border-b border-white/[0.06]">
      <div className="studio-grid absolute inset-0 opacity-60" />
      <div className="site-container relative grid min-h-[680px] items-center gap-8 py-12 lg:grid-cols-[55%_45%]">
        <div className="relative z-10 fade-up">
          <div className="mb-7 flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.22em] text-violet-300 sm:text-xs">
            <span className="h-px w-12 bg-violet-400" />{t("eyebrow")}
          </div>
          <h1 className="max-w-3xl text-[clamp(3.25rem,7.2vw,6.5rem)] font-bold leading-[0.88] tracking-[-0.065em] text-white">
            <span className="block">{locale === "es" ? "Construimos" : "We build"}</span>
            <span className="violet-text block">{locale === "es" ? "experiencias" : "digital"}</span>
            <span className="violet-text block">{locale === "es" ? "digitales" : "experiences"}</span>
            <span className="block text-[0.82em]">{locale === "es" ? "que transforman." : "that transform."}</span>
          </h1>
          <p className="mt-7 max-w-xl text-base leading-7 text-slate-300 sm:text-lg">{t("description")}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href={locale === "es" ? "/contacto" : "/contact"} className="group flex items-center gap-2 rounded-md bg-violet-600 px-5 py-3.5 text-sm font-bold text-white shadow-[0_12px_35px_rgba(99,102,241,.28)] hover:bg-violet-500">
              {t("cta")} <ArrowUpRight size={16} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
            <Link href={locale === "es" ? "/proyectos" : "/projects"} className="flex items-center gap-2 rounded-md border border-white/10 bg-white/[0.04] px-5 py-3.5 text-sm font-bold text-white hover:bg-white/[0.08]">
              <Monitor size={16} />{t("projects")}
            </Link>
          </div>
        </div>

        <div className="absolute bottom-[-20px] right-[-12%] h-[78%] w-[58%] opacity-90 lg:relative lg:bottom-auto lg:right-auto lg:h-[610px] lg:w-full fade-up fade-up-delay-2">
          <div className="absolute inset-0 bg-gradient-to-r from-[#0b0f19] via-transparent to-transparent z-10" />
          <div className="absolute inset-0 z-10 bg-gradient-to-t from-[#0b0f19] via-transparent to-transparent" />
          <Image src="/images/hero-architecture.png" alt={t("imageAlt")} fill priority sizes="(max-width: 1024px) 60vw, 44vw" className="object-cover object-center" />
          <div className="absolute right-0 bottom-7 z-20 grid grid-cols-3 gap-px overflow-hidden rounded-lg border border-white/10 bg-white/10 backdrop-blur-md">
            {[{icon:Layers3,n:"03",l:t("stats.services")},{icon:Users,n:"+10",l:t("stats.clients")},{icon:CalendarDays,n:"3+",l:t("stats.experience")}].map((item) => (
              <div key={item.l} className="flex min-w-[108px] items-center gap-2 bg-[#111827]/90 px-3 py-4">
                <item.icon size={18} className="text-violet-300" /><div><b className="block text-sm">{item.n}</b><span className="text-[9px] text-slate-400">{item.l}</span></div>
              </div>
            ))}
          </div>
        </div>
        <div className="absolute bottom-5 left-1/2 hidden -translate-x-1/2 text-slate-500 lg:block"><ArrowDown size={20} /></div>
      </div>
    </section>
  );
}

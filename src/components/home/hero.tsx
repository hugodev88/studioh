import Image from "next/image";
import { ArrowDown, ArrowUpRight, Monitor } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";

export function Hero() {
  const locale = useLocale();
  const t = useTranslations("Home.hero");
  return (
    <section className="relative overflow-hidden border-b border-white/[0.06]">
      <div className="studio-grid absolute inset-0 opacity-60" />
      <div className="site-container relative grid items-center gap-8 py-14 lg:min-h-[680px] lg:grid-cols-[55%_45%] lg:py-16">
        <div className="relative z-10 fade-up">
          <div className="mb-7 flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.22em] text-violet-300 sm:text-xs">
            <span className="h-px w-12 bg-violet-400" />{t("eyebrow")}
          </div>
          <h1 className="max-w-3xl text-[clamp(2.75rem,7vw,6.25rem)] font-bold leading-[0.94] tracking-[-0.055em] text-white">
            <span className="block">{locale === "es" ? "Construimos" : "We build"}</span>
            <span className="violet-text block">{locale === "es" ? "experiencias digitales" : "digital experiences"}</span>
            <span className="block">{locale === "es" ? "que transforman." : "that transform."}</span>
          </h1>
          <p className="mt-7 max-w-xl text-base leading-7 text-slate-300 sm:text-lg">{t("description")}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href={locale === "es" ? "/contacto" : "/contact"} className="group flex items-center gap-2 rounded-md bg-violet-600 px-5 py-3.5 text-sm font-bold text-white shadow-[0_12px_35px_rgba(99,102,241,.28)] hover:bg-violet-500">
              {t("cta")} <ArrowUpRight size={16} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
            <Link href={locale === "es" ? "/servicios" : "/services"} className="flex items-center gap-2 rounded-md border border-white/10 bg-white/[0.04] px-5 py-3.5 text-sm font-bold text-white hover:bg-white/[0.08]">
              <Monitor size={16} />{t("services")}
            </Link>
          </div>
        </div>

        <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg opacity-90 sm:aspect-[16/10] lg:absolute lg:bottom-0 lg:right-[-8%] lg:h-[78%] lg:w-[58%] lg:aspect-auto fade-up fade-up-delay-2">
          <div className="absolute inset-0 bg-gradient-to-r from-[#0b0f19] via-transparent to-transparent z-10" />
          <div className="absolute inset-0 z-10 bg-gradient-to-t from-[#0b0f19] via-transparent to-transparent" />
          <Image src="/hero-home-architecture.png" alt={t("imageAlt")} fill priority sizes="(max-width: 1024px) 100vw, 58vw" className="object-cover object-center" />
        </div>
        <div className="absolute bottom-5 left-1/2 hidden -translate-x-1/2 text-slate-500 lg:block"><ArrowDown size={20} /></div>
      </div>
    </section>
  );
}

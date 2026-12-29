import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";

export function Showcase() {
  const locale = useLocale();
  const t = useTranslations("Home.showcase");
  return (
    <section className="border-b border-white/[0.06] py-20 lg:py-28">
      <div className="site-container">
        <div className="mb-10 flex items-end justify-between gap-6">
          <div>
            <p className="mb-5 flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.2em] text-violet-300"><span className="h-px w-10 bg-violet-400" />{t("eyebrow")}</p>
            <h2 className="text-[clamp(2.5rem,5vw,4.6rem)] font-bold leading-none tracking-[-0.055em]">{t("title")}</h2>
          </div>
          <Link href={locale === "es" ? "/proyectos" : "/projects"} className="hidden items-center gap-2 text-sm text-violet-300 sm:flex">{t("all")} <ArrowUpRight size={16} /></Link>
        </div>
        <div className="relative overflow-hidden rounded-xl border border-dashed border-violet-400/30 bg-[#151b2b]">
          <div className="relative aspect-[16/8] w-full opacity-50 sm:aspect-[16/7]">
            <Image src="/images/hero-architecture.png" alt={t("imageAlt")} fill sizes="(max-width: 1280px) 100vw, 1280px" className="object-cover" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#151b2b] via-[#151b2b]/70 to-transparent" />
          </div>
          <div className="absolute inset-0 flex items-center px-8 sm:px-14">
            <div className="max-w-md">
              <span className="mb-5 inline-flex rounded-full border border-violet-400/30 bg-violet-400/10 px-3 py-1 text-xs font-bold text-violet-200">{t("preparing")}</span>
              <h3 className="text-3xl font-bold">{t("heading")}</h3>
              <p className="mt-3 text-sm leading-6 text-slate-300">{t("description")}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

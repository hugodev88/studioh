import { ArrowUpRight } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";

export function CTA() {
  const locale = useLocale();
  const t = useTranslations("Home.cta");
  return (
    <section className="py-16 lg:py-20">
      <div className="site-container">
        <div className="relative overflow-hidden rounded-xl border border-violet-400/20 bg-gradient-to-r from-[#171d3b] via-[#20264a] to-[#171d3b] px-7 py-10 lg:px-12 lg:py-12">
          <div className="absolute right-[-80px] top-[-150px] h-72 w-72 rotate-45 border border-violet-300/20" />
          <div className="relative flex flex-col gap-7 sm:flex-row sm:items-center sm:justify-between">
            <div><h2 className="text-3xl font-bold tracking-tight sm:text-4xl">{t("title")}</h2><p className="mt-2 text-sm text-slate-300">{t("description")}</p></div>
            <Link href={locale === "es" ? "/contacto" : "/contact"} className="group flex w-fit shrink-0 items-center gap-2 rounded-md bg-violet-600 px-5 py-3.5 text-sm font-bold text-white hover:bg-violet-500">
              {t("button")} <ArrowUpRight size={16} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

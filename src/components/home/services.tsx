import { ArrowUpRight, Laptop, Layers3, ChartNoAxesCombined, Headphones } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";

const icons = [Laptop, Layers3, ChartNoAxesCombined, Headphones];

export function Services() {
  const locale = useLocale();
  const t = useTranslations("Home.services");
  const keys = ["corporateWeb","landingPages","seo","maintenance"];
  return (
    <section id="servicios" className="border-b border-white/[0.06] bg-[#111827] py-20 lg:py-28">
      <div className="site-container">
        <div className="grid gap-8 lg:grid-cols-[1fr_0.75fr]">
          <div>
            <p className="mb-5 flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.2em] text-violet-300"><span className="h-px w-10 bg-violet-400" />{t("eyebrow")}</p>
            <h2 className="max-w-3xl text-[clamp(2.5rem,5vw,4.6rem)] font-bold leading-[0.98] tracking-[-0.055em]">{t("title")}</h2>
          </div>
          <p className="max-w-md self-end text-base leading-7 text-slate-400 lg:justify-self-end">{t("description")}</p>
        </div>
        <div className="mt-12 grid gap-4 md:grid-cols-2">
          {keys.map((key, index) => {
            const Icon = icons[index];
            return (
              <Link key={key} href={locale === "es" ? "/servicios" : "/services"} className="card-lift relative min-h-[190px] rounded-xl border border-white/[0.09] bg-[#1a2234] p-6 sm:p-8">
                <span className="absolute right-5 top-4 text-5xl font-black text-white/[0.035]">{String(index + 1).padStart(2,"0")}</span>
                <Icon className="mb-8 text-violet-400" size={30} strokeWidth={1.5} />
                <h3 className="max-w-md text-xl font-bold leading-tight">{t(`items.${key}.title`)}</h3>
                <p className="mt-3 max-w-md text-sm leading-6 text-slate-400">{t(`items.${key}.description`)}</p>
                <ArrowUpRight size={19} className="absolute bottom-7 right-7 text-violet-300" />
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}

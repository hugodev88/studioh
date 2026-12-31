import {
  ArrowUpRight,
  Braces,
  Gauge,
  Globe2,
  Headphones,
  Mail,
  RotateCcw,
  Search,
  Server,
  Compass,
} from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";

const icons = [Braces, Search, RotateCcw, Gauge, Headphones, Compass];
const complementaryIcons = [Globe2, Server, Mail];

export function Services() {
  const locale = useLocale();
  const t = useTranslations("Home.services");
  const keys = ["web", "seo", "redesign", "performance", "maintenance", "consulting"];
  const complementaryKeys = ["domain", "hosting", "email"];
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
        <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-12">
          {keys.map((key, index) => {
            const Icon = icons[index];
            const sizeClass =
              index === 0
                ? "lg:col-span-7 lg:min-h-[248px]"
                : index === 1
                  ? "lg:col-span-5 lg:min-h-[248px]"
                  : "lg:col-span-4";
            return (
              <Link
                key={key}
                href={locale === "es" ? "/servicios" : "/services"}
                className={`card-lift relative min-h-[210px] rounded-lg border p-6 sm:p-7 ${sizeClass} ${
                  index < 2
                    ? "border-violet-400/35 bg-[#202844]"
                    : "border-white/[0.09] bg-[#1a2234]"
                }`}
              >
                <span className="absolute right-5 top-4 text-4xl font-black text-white/[0.035]">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <Icon className="mb-7 text-violet-400" size={29} strokeWidth={1.5} aria-hidden="true" />
                <h3 className="max-w-md text-xl font-bold leading-tight">{t(`items.${key}.title`)}</h3>
                <p className="mt-3 max-w-lg pr-8 text-sm leading-6 text-slate-400">{t(`items.${key}.description`)}</p>
                <span className="absolute bottom-6 right-6 inline-flex size-9 items-center justify-center rounded-full border border-white/[0.08] text-violet-300">
                  <ArrowUpRight size={17} aria-hidden="true" />
                </span>
              </Link>
            );
          })}
        </div>
        <div className="mt-12">
          <h3 className="text-2xl font-bold">{t("complementary.title")}</h3>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-400">
            {t("complementary.description")}
          </p>
          <div className="mt-6 grid gap-3 md:grid-cols-3">
            {complementaryKeys.map((key, index) => {
              const Icon = complementaryIcons[index];
              return (
                <Link
                  key={key}
                  href={locale === "es" ? "/servicios" : "/services"}
                  className="card-lift flex min-h-[128px] items-start gap-4 rounded-lg border border-white/[0.08] bg-[#111827] p-5"
                >
                  <Icon size={22} className="mt-1 shrink-0 text-slate-300" strokeWidth={1.5} aria-hidden="true" />
                  <div className="pr-4">
                    <h4 className="font-bold">{t(`complementary.items.${key}.title`)}</h4>
                    <p className="mt-2 text-sm leading-5 text-slate-400">
                      {t(`complementary.items.${key}.description`)}
                    </p>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

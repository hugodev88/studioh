import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";

export function AboutPreview() {
  const locale = useLocale();
  const t = useTranslations("Home.about");

  return (
    <section className="border-b border-white/[0.06] py-16 lg:py-24">
      <div className="site-container grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <div className="relative aspect-[4/3] overflow-hidden rounded-lg border border-white/[0.08]">
          <Image
            src="/home-about-workspace.png"
            alt={t("imageAlt")}
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
          />
        </div>
        <div>
          <p className="mb-5 flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.2em] text-violet-300">
            <span className="h-px w-10 bg-violet-400" />
            {t("eyebrow")}
          </p>
          <h2 className="text-[clamp(2.5rem,5vw,4.6rem)] font-bold leading-[0.98] tracking-[-0.055em]">
            {t("title")}
          </h2>
          <p className="mt-6 max-w-xl text-base leading-7 text-slate-400">
            {t("description")}
          </p>
          <Link
            href={locale === "es" ? "/nosotros" : "/about"}
            className="mt-7 inline-flex min-h-11 items-center gap-2 text-sm font-bold text-violet-300 hover:text-violet-200"
          >
            {t("link")}
            <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}

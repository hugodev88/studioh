import Image from "next/image";
import { Layers3, SlidersHorizontal, UsersRound, Zap } from "lucide-react";
import { useTranslations } from "next-intl";

const features = [
  { key: "b2b", Icon: Layers3 },
  { key: "tailored", Icon: SlidersHorizontal },
  { key: "technology", Icon: Zap },
  { key: "support", Icon: UsersRound },
] as const;

export function AboutPreview() {
  const t = useTranslations("Home.about");

  return (
    <section
      id="nosotros"
      className="relative overflow-hidden border-b border-white/[0.06] py-16 lg:py-24"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_90%_50%,rgba(124,58,237,0.09),transparent_48%)]" />
      <div className="site-container relative grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <div>
          <p className="mb-5 flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.2em] text-violet-300">
            <span className="h-px w-10 bg-violet-400" aria-hidden="true" />
            {t("eyebrow")}
          </p>
          <h2 className="max-w-2xl text-[clamp(2.5rem,5vw,4.3rem)] font-bold leading-[0.98] tracking-[-0.055em]">
            {t("title")}{" "}
            <span className="violet-text">{t("highlight")}</span>
          </h2>
          <p className="mt-6 max-w-xl text-base leading-7 text-slate-400">
            {t("description")}
          </p>
          <div className="mt-7 grid gap-3 sm:grid-cols-2">
            {features.map(({ key, Icon }) => (
              <article
                key={key}
                className="flex items-start gap-3 rounded-lg border border-white/[0.08] bg-[#151b2b]/90 p-4"
              >
                <span className="flex size-9 shrink-0 items-center justify-center rounded-md border border-violet-300/15 bg-violet-400/10 text-violet-300">
                  <Icon size={18} strokeWidth={1.6} aria-hidden="true" />
                </span>
                <div>
                  <h3 className="text-sm font-bold text-white">
                    {t(`features.${key}.title`)}
                  </h3>
                  <p className="mt-1 text-xs leading-5 text-slate-400">
                    {t(`features.${key}.description`)}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
        <div className="relative aspect-[4/3] overflow-hidden rounded-xl border border-white/[0.1]">
          <Image
            src="/home-about-workspace.png"
            alt={t("imageAlt")}
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#060A12]/25 via-transparent to-transparent" />
        </div>
      </div>
    </section>
  );
}

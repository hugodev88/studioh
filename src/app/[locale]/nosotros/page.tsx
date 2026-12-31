import { PageHero } from "@/components/shared/page-hero";
import { CTA } from "@/components/home/cta";
import { Crosshair, Gem, Handshake, Lightbulb } from "lucide-react";
import { getTranslations } from "next-intl/server";

export default async function AboutPage() {
  const t = await getTranslations("About");
  const values = [
    { Icon: Crosshair, key: "precision" },
    { Icon: Gem, key: "creativity" },
    { Icon: Handshake, key: "commitment" },
    { Icon: Lightbulb, key: "innovation" },
  ];

  return (
    <main>
      <PageHero
        eyebrow={t("eyebrow")}
        title={t("title")}
        highlighted={t("highlight")}
        description={t("description")}
      />
      <section className="py-16 lg:py-24">
        <div className="site-container grid gap-6 lg:grid-cols-2">
          <article className="rounded-xl border border-white/[0.08] bg-[#151b2b] p-8 lg:p-12">
            <span className="text-xs font-bold text-violet-300">01</span>
            <h2 className="mt-5 text-3xl font-bold">{t("mission.title")}</h2>
            <p className="mt-5 max-w-lg text-base leading-7 text-slate-400">
              {t("mission.text")}
            </p>
          </article>
          <article className="rounded-xl border border-violet-400/20 bg-gradient-to-br from-[#1a2234] to-[#151b2b] p-8 lg:p-12">
            <span className="text-xs font-bold text-violet-300">02</span>
            <h2 className="mt-5 text-3xl font-bold">{t("vision.title")}</h2>
            <p className="mt-5 max-w-lg text-base leading-7 text-slate-400">
              {t("vision.text")}
            </p>
          </article>
        </div>
      </section>
      <section className="border-y border-white/[0.07] bg-[#111827] py-16 lg:py-24">
        <div className="site-container">
          <p className="mb-5 text-xs font-bold uppercase tracking-[0.2em] text-violet-300">
            {t("values.eyebrow")}
          </p>
          <h2 className="text-4xl font-bold lg:text-6xl">
            {t("values.title")}
          </h2>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {values.map(({ Icon, key }, index) => (
              <article
                key={key}
                className="card-lift rounded-xl border border-white/[0.08] bg-[#1a2234] p-6"
              >
                <span className="float-right text-3xl font-black text-white/[0.06]">
                  0{index + 1}
                </span>
                <Icon
                  className="mb-10 text-violet-400"
                  size={30}
                  strokeWidth={1.4}
                />
                <h3 className="text-xl font-bold">
                  {t(`values.items.${key}.title`)}
                </h3>
                <p className="mt-3 text-sm leading-6 text-slate-400">
                  {t(`values.items.${key}.description`)}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <CTA />
    </main>
  );
}

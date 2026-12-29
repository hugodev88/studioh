import { PageHero } from "@/components/shared/page-hero";
import { CTA } from "@/components/home/cta";
import { getTranslations } from "next-intl/server";

export default async function ServicesPage() {
  const t = await getTranslations("Services");
  const items = ["corporate","landing","seo","maintenance"] as const;
  return (
    <main>
      <PageHero eyebrow={t("eyebrow")} title={t("title")} highlighted={t("highlight")} description={t("description")} />
      <section className="py-16 lg:py-24">
        <div className="site-container space-y-6">
          {items.map((item, index) => (
            <article key={item} className="grid overflow-hidden rounded-xl border border-white/[0.08] bg-[#151b2b] lg:grid-cols-2">
              <div className={`relative min-h-[280px] lg:min-h-[390px] ${index % 2 ? "lg:order-2" : ""}`}><div className="studio-grid absolute inset-0" /><div className="absolute inset-[12%] rotate-6 border border-violet-400/30" /><div className="absolute inset-[20%] -rotate-6 border border-white/10" /></div>
              <div className="flex flex-col justify-center p-7 sm:p-10 lg:p-14">
                <span className="text-5xl font-black text-white/[0.06]">0{index+1}</span>
                <h2 className="mt-3 text-3xl font-bold">{t(`items.${item}.title`)}</h2>
                <p className="mt-4 max-w-lg text-sm leading-7 text-slate-400">{t(`items.${item}.description`)}</p>
                <ul className="mt-6 grid gap-2 text-sm text-slate-300 sm:grid-cols-2">{["one","two","three","four"].map((benefit) => <li key={benefit} className="flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-violet-400" />{t(`items.${item}.${benefit}`)}</li>)}</ul>
              </div>
            </article>
          ))}
        </div>
      </section>
      <CTA />
    </main>
  );
}

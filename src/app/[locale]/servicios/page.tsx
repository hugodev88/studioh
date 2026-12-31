import { PageHero } from "@/components/shared/page-hero";
import { CTA } from "@/components/home/cta";
import { CarePlans } from "@/components/services/care-plans";
import { Link } from "@/i18n/navigation";
import { getTranslations } from "next-intl/server";

export default async function ServicesPage() {
  const t = await getTranslations("Services");
  const plans = [
    { id: "start", featureCount: 6, recommended: false },
    { id: "essential", featureCount: 6, recommended: true },
    { id: "corporate", featureCount: 7, recommended: false },
  ] as const;
  return (
    <main>
      <PageHero eyebrow={t("eyebrow")} title={t("title")} highlighted={t("highlight")} description={t("description")} />
      <section
        aria-labelledby="web-packages-title"
        className="border-b border-white/[0.07] bg-[#0b0f19] py-16 lg:py-24"
      >
        <div className="site-container">
          <div className="max-w-3xl">
            <p className="mb-5 flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.2em] text-violet-300">
              <span className="h-px w-10 bg-violet-400" aria-hidden="true" />
              {t("packages.eyebrow")}
            </p>
            <h2
              id="web-packages-title"
              className="text-[clamp(2.5rem,5vw,4.4rem)] font-bold leading-[0.98] tracking-[-0.055em]"
            >
              {t("packages.title")}
            </h2>
            <p className="mt-5 text-lg font-semibold leading-7 text-violet-200 sm:text-xl">
              {t("packages.subtitle")}
            </p>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-400 sm:text-base">
              {t("packages.description")}
            </p>
            <p className="mt-5 text-xs font-medium text-slate-300">
              {t("packages.priceNote")}
            </p>
          </div>

          <div className="mt-10 grid items-stretch gap-4 lg:grid-cols-3">
            {plans.map((plan) => (
              <article
                key={plan.id}
                className={`card-lift relative flex flex-col rounded-lg border p-6 sm:p-7 ${
                  plan.recommended
                    ? "border-violet-400/55 bg-[#202844]"
                    : "border-white/[0.09] bg-[#151b2b]"
                }`}
              >
                {plan.recommended && (
                  <span className="absolute left-1/2 top-0 inline-flex -translate-x-1/2 -translate-y-1/2 items-center whitespace-nowrap rounded-full bg-gradient-to-r from-violet-600 to-fuchsia-600 px-5 py-1.5 text-[10px] font-bold uppercase tracking-[0.14em] text-white shadow-[0_0_24px_rgba(168,85,247,0.55)]">
                    {t("packages.recommended")}
                  </span>
                )}
                <h3 className="text-2xl font-bold tracking-tight text-white">
                  {t(`packages.plans.${plan.id}.name`)}
                </h3>
                <p className="mt-1 text-xs font-medium text-slate-400">
                  {t(`packages.plans.${plan.id}.audience`)}
                </p>
                <p className="mt-6 flex items-baseline gap-2">
                  <span className="text-4xl font-bold tracking-[-0.05em] text-white sm:text-[2.75rem]">
                    {t(`packages.plans.${plan.id}.price`)}
                  </span>
                  <span className="text-xs font-semibold tracking-wide text-slate-400">
                    {t("packages.currency")}
                  </span>
                </p>
                <p className="mt-4 min-h-[4.5rem] text-sm leading-6 text-slate-300">
                  {t(`packages.plans.${plan.id}.description`)}
                </p>
                <ul
                  aria-label={t("packages.featuresLabel")}
                  className="mt-6 flex-1 space-y-3 border-t border-white/[0.08] pt-5 text-sm text-slate-300"
                >
                  {Array.from({ length: plan.featureCount }, (_, index) => (
                    <li
                      key={index}
                      className="flex items-start gap-3 leading-5"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2 size-1.5 shrink-0 bg-violet-300"
                      />
                      {t(
                        `packages.plans.${plan.id}.features.${index + 1}`,
                      )}
                    </li>
                  ))}
                </ul>
                <p className="mt-6 border-t border-white/[0.08] pt-4 text-xs text-slate-400">
                  {t("packages.deliveryLabel")}{" "}
                  <span className="font-semibold text-slate-200">
                    {t(`packages.plans.${plan.id}.delivery`)}
                  </span>
                </p>
                <Link
                  href={`/contacto?paquete=${plan.id}`}
                  data-package={plan.id}
                  className={`mt-6 inline-flex min-h-11 items-center justify-center rounded-md px-4 py-3 text-sm font-bold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-300 ${
                    plan.recommended
                      ? "bg-violet-600 text-white hover:bg-violet-500"
                      : "border border-white/15 text-white hover:border-violet-300/50 hover:bg-violet-400/10"
                  }`}
                >
                  {t(`packages.plans.${plan.id}.button`)}
                </Link>
              </article>
            ))}
          </div>

          <aside
            aria-label={t("packages.conditionsLabel")}
            className="mt-5 border border-white/[0.08] bg-[#111827] px-5 py-5 sm:px-6"
          >
            <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-slate-200">
              {t("packages.conditionsTitle")}
            </h3>
            <ul className="mt-4 grid gap-x-8 gap-y-3 text-xs leading-5 text-slate-400 sm:grid-cols-2 lg:grid-cols-3">
              {Array.from({ length: 6 }, (_, index) => (
                <li key={index} className="flex items-start gap-2.5">
                  <span
                    aria-hidden="true"
                    className="mt-2 size-1 shrink-0 bg-violet-300"
                  />
                  {t(`packages.conditions.${index + 1}`)}
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </section>
      <CarePlans />
      <CTA />
    </main>
  );
}

import {
  CalendarDays,
  Clock3,
  Infinity,
  Layers3,
  Wrench,
} from "lucide-react";
import { getTranslations } from "next-intl/server";

const plans = [
  { id: "basic", featureCount: 3, recommended: false },
  { id: "growth", featureCount: 3, recommended: true },
  { id: "partner", featureCount: 5, recommended: false },
] as const;

const conditions = [
  { id: "advance", Icon: CalendarDays },
  { id: "commitment", Icon: Infinity },
  { id: "cancellation", Icon: Clock3 },
  { id: "external", Icon: Layers3 },
] as const;

export async function CarePlans() {
  const t = await getTranslations("Services.care");

  return (
    <section
      aria-labelledby="care-plans-title"
      className="border-b border-white/[0.07] bg-[#0b0f19] py-16 lg:py-24"
    >
      <div className="site-container">
        <header className="mx-auto max-w-3xl text-center">
          <p className="mb-4 flex items-center justify-center gap-3 text-[10px] font-bold uppercase tracking-[0.2em] text-violet-300">
            <span className="h-px w-8 bg-violet-400" aria-hidden="true" />
            {t("eyebrow")}
            <span className="h-px w-8 bg-violet-400" aria-hidden="true" />
          </p>
          <h2
            id="care-plans-title"
            className="text-[clamp(2rem,4vw,3.5rem)] font-bold leading-tight tracking-[-0.045em] text-white"
          >
            {t("title")}{" "}
            <span className="text-violet-300">{t("highlight")}</span>
          </h2>
          <p className="mt-4 text-sm leading-6 text-slate-400 sm:text-base">
            {t("description")}
          </p>
        </header>

        <div className="mt-10 grid overflow-hidden rounded-xl border border-white/10 bg-white/[0.08] p-px shadow-[0_0_40px_rgba(139,92,246,0.08)] transition-colors duration-200 hover:border-violet-300/25 motion-reduce:transition-none md:grid-cols-2 xl:grid-cols-4">
          <article className="min-w-0 bg-[#0b1120] p-6 transition-colors duration-200 hover:bg-[#10182a] motion-reduce:transition-none sm:p-7">
            <span className="mb-5 inline-flex size-11 items-center justify-center rounded-lg border border-violet-300/20 bg-violet-400/10 text-violet-300">
              <Wrench size={22} strokeWidth={1.6} aria-hidden="true" />
            </span>
            <h3 className="font-serif text-2xl font-medium leading-tight text-white">
              {t("intro.title")}
            </h3>
            <p className="mt-3 text-sm leading-6 text-slate-400">
              {t("intro.description")}
            </p>
          </article>

          {plans.map((plan) => (
            <article
              key={plan.id}
              className={`relative min-w-0 p-6 transition-colors duration-200 motion-reduce:transition-none sm:p-7 ${
                plan.recommended
                  ? "bg-violet-400/[0.08] ring-1 ring-inset ring-violet-400/30 hover:bg-violet-400/[0.12]"
                  : "bg-[#0b1120] hover:bg-[#10182a]"
              }`}
            >
              <div className="mb-3 flex h-6 items-center">
                {plan.recommended && (
                  <span className="inline-flex items-center rounded-full bg-violet-500/20 px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.12em] text-violet-200">
                    {t("recommended")}
                  </span>
                )}
              </div>
              <h3 className="text-lg font-bold tracking-tight text-white">
                {t(`plans.${plan.id}.name`)}
              </h3>
              <p className="mt-2 flex flex-wrap items-baseline gap-x-2">
                <span
                  className={`text-3xl font-bold tracking-[-0.04em] ${
                    plan.recommended ? "text-violet-200" : "text-violet-300"
                  }`}
                >
                  {t(`plans.${plan.id}.price`)}
                </span>
                <span className="text-xs font-medium text-slate-400">
                  {t("period")}
                </span>
              </p>
              <ul
                aria-label={t("featuresLabel")}
                className="mt-5 space-y-2.5 border-t border-white/[0.08] pt-4 text-xs leading-5 text-slate-300"
              >
                {Array.from({ length: plan.featureCount }, (_, index) => (
                  <li
                    key={index}
                    className="flex items-start gap-2.5"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-[7px] size-1.5 shrink-0 rounded-full bg-violet-300"
                    />
                    {t(`plans.${plan.id}.features.${index + 1}`)}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <ul
          aria-label={t("conditionsLabel")}
          className="mt-6 grid gap-x-8 gap-y-4 sm:grid-cols-2 xl:grid-cols-4"
        >
          {conditions.map(({ id, Icon }) => (
            <li key={id} className="flex items-center gap-3">
              <Icon
                size={21}
                strokeWidth={1.7}
                className="shrink-0 text-violet-300"
                aria-hidden="true"
              />
              <span className="text-xs leading-5 text-slate-400 sm:text-sm">
                {t(`conditions.${id}`)}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

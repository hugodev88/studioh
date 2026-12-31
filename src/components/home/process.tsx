import { useTranslations } from "next-intl";

export function Process() {
  const t = useTranslations("Home.process");
  const keys = ["discovery","strategy","design","launch"];
  return (
    <section className="border-b border-white/[0.06] bg-[#111827] py-20 lg:py-28">
      <div className="site-container">
        <p className="mb-5 flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.2em] text-violet-300"><span className="h-px w-10 bg-violet-400" />{t("eyebrow")}</p>
        <h2 className="text-[clamp(2.5rem,5vw,4.6rem)] font-bold leading-none tracking-[-0.055em]">{t("title")}</h2>
        <div className="mt-12 grid border-t border-white/[0.09] md:grid-cols-2 lg:grid-cols-4">
          {keys.map((key, index) => (
            <article key={key} className="relative border-b border-white/[0.09] px-1 py-8 md:px-6 lg:border-b-0 lg:border-r lg:px-8 lg:first:pl-0 lg:last:border-r-0">
              {index < 3 && <span className="absolute right-[-6px] top-12 z-10 hidden h-px w-12 bg-violet-400/70 lg:block" />}
              <span className="text-5xl font-black text-white/[0.07]">0{index + 1}</span>
              <h3 className="mt-5 text-lg font-bold">{t(`steps.${key}.title`)}</h3>
              <p className="mt-3 max-w-xs text-sm leading-6 text-slate-400">{t(`steps.${key}.description`)}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

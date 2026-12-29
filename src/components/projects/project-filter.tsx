"use client";

import { useTranslations } from "next-intl";
import { useState } from "react";
import { Layers3 } from "lucide-react";

export function ProjectFilter() {
  const t = useTranslations("Projects");
  const [filter, setFilter] = useState("all");
  const filters = ["all","engineering","consulting","technical"];
  return (
    <section className="py-16 lg:py-20">
      <div className="site-container">
        <div className="mb-10 flex flex-wrap gap-2" role="group" aria-label={t("filterLabel")}>
          {filters.map((item) => (
            <button key={item} type="button" aria-pressed={filter === item} onClick={() => setFilter(item)} className={`rounded-full border px-4 py-2 text-xs font-bold transition-colors ${filter === item ? "border-violet-400 bg-violet-500/15 text-violet-200" : "border-white/10 text-slate-400 hover:border-white/25 hover:text-white"}`}>
              {t(`filters.${item}`)}
            </button>
          ))}
        </div>
        <div className="grid min-h-[300px] place-items-center rounded-xl border border-dashed border-violet-400/25 bg-[#151b2b] px-6 text-center">
          <div className="max-w-lg">
            <Layers3 className="mx-auto mb-5 text-violet-400" size={38} strokeWidth={1.4} />
            <h2 className="text-2xl font-bold">{t("empty.title")}</h2>
            <p className="mt-3 text-sm leading-6 text-slate-400">{t("empty.description")}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

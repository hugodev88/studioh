"use client";

import { useState, type FormEvent } from "react";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { useTranslations } from "next-intl";

export function ContactForm() {
  const t = useTranslations("Contact");
  const [status, setStatus] = useState<"idle"|"sending">("idle");

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!event.currentTarget.checkValidity()) return;
    setStatus("sending");
    window.setTimeout(() => setStatus("idle"), 700);
  };

  const fieldClass = "mt-2 w-full rounded-md border border-white/10 bg-white/[0.035] px-4 py-3 text-sm text-white outline-none transition-colors placeholder:text-slate-600 focus:border-violet-400";
  return (
    <section className="border-t border-white/[0.07] py-16 lg:py-20">
      <div className="site-container grid gap-12 lg:grid-cols-[0.75fr_1.25fr]">
        <aside>
          <h2 className="text-3xl font-bold">{t("intro.title")}</h2>
          <p className="mt-4 max-w-sm text-sm leading-6 text-slate-400">{t("intro.description")}</p>
          <div className="mt-8 space-y-5">
            <a href="mailto:hola@studioh.mx" className="flex items-center gap-3 text-sm text-slate-300 hover:text-white"><Mail size={17} className="text-violet-400" /> hola@studioh.mx</a>
            <div className="flex items-center gap-3 text-sm text-slate-400"><Phone size={17} className="text-violet-400" /> {t("notAvailable")}</div>
            <div className="flex items-start gap-3 text-sm text-slate-400"><MapPin size={17} className="mt-0.5 shrink-0 text-violet-400" /> {t("location")}</div>
          </div>
        </aside>
        <form onSubmit={submit} className="grid gap-5 sm:grid-cols-2" noValidate={false}>
          <label className="text-xs font-bold text-slate-300">{t("form.name")}<input required name="name" className={fieldClass} /></label>
          <label className="text-xs font-bold text-slate-300">{t("form.company")}<input name="company" className={fieldClass} /></label>
          <label className="text-xs font-bold text-slate-300">{t("form.email")}<input required type="email" name="email" className={fieldClass} /></label>
          <label className="text-xs font-bold text-slate-300">{t("form.service")}<select required name="service" className={fieldClass}><option value="">—</option><option>{t("services.web")}</option><option>{t("services.landing")}</option><option>{t("services.seo")}</option><option>{t("services.support")}</option></select></label>
          <label className="text-xs font-bold text-slate-300 sm:col-span-2">{t("form.budget")}<input name="budget" className={fieldClass} /></label>
          <label className="text-xs font-bold text-slate-300 sm:col-span-2">{t("form.message")}<textarea required name="message" rows={5} className={fieldClass} /></label>
          <div className="sm:col-span-2">
            <button type="submit" disabled={status !== "idle"} className="group flex items-center gap-2 rounded-md bg-violet-600 px-5 py-3.5 text-sm font-bold text-white hover:bg-violet-500 disabled:opacity-60">
              {status === "sending" ? t("sending") : t("send")} <ArrowUpRight size={16} />
            </button>
            <p role="status" className="mt-4 text-sm text-amber-200">{t("pendingIntegration")}</p>
          </div>
        </form>
      </div>
    </section>
  );
}

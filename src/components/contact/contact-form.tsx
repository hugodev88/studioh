"use client";

import { useState, type FormEvent } from "react";
import Image from "next/image";
import { ArrowUpRight, Mail } from "lucide-react";
import { useTranslations } from "next-intl";
import { WhatsAppMark } from "@/components/ui/whatsapp-mark";

export function ContactForm() {
  const t = useTranslations("Contact");
  const [status, setStatus] = useState<"idle" | "prepared">("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const values = {
      name: String(form.get("name") ?? "").trim(),
      email: String(form.get("email") ?? "").trim(),
      company: String(form.get("company") ?? "").trim(),
      projectType: String(form.get("projectType") ?? "").trim(),
      message: String(form.get("message") ?? "").trim(),
    };
    const nextErrors: Record<string, string> = {};
    if (!values.name) nextErrors.name = t("validation.name");
    if (!values.email) nextErrors.email = t("validation.email");
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email))
      nextErrors.email = t("validation.emailInvalid");
    if (!values.projectType)
      nextErrors.projectType = t("validation.projectType");
    if (!values.message) nextErrors.message = t("validation.message");
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) return;

    const body = [
      `${t("form.name")}: ${values.name}`,
      `${t("form.email")}: ${values.email}`,
      `${t("form.company")}: ${values.company || "-"}`,
      `${t("form.projectType")}: ${values.projectType}`,
      "",
      values.message,
    ].join("\n");
    setStatus("prepared");
    window.location.href = `mailto:hugovi1@yahoo.fr?subject=${encodeURIComponent(`${t("mailSubject")} — ${values.name}`)}&body=${encodeURIComponent(body)}`;
  };

  const fieldClass =
    "mt-2 min-h-11 w-full rounded-md border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-white outline-none transition-all placeholder:text-slate-500 focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20";

  return (
    <section className="pb-16 pt-12 lg:pb-24 lg:pt-16">
      <div className="site-container grid grid-cols-1 items-stretch gap-12 lg:grid-cols-2 lg:gap-16">
        <aside className="flex flex-col">
          <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
            {t("intro.title")}
          </h2>
          <p className="mt-4 max-w-lg text-sm leading-6 text-slate-400 sm:text-base sm:leading-7">
            {t("intro.description")}
          </p>
          <div className="mt-7 space-y-4">
            <a
              href="https://wa.me/523314898447"
              target="_blank"
              rel="noreferrer"
              className="flex min-h-14 items-center gap-3 text-sm text-slate-300 hover:text-white"
            >
              <span className="flex size-11 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-violet-300">
                <WhatsAppMark className="size-5 text-[#25D366]" />
              </span>
              <span>
                <span className="block text-xs text-slate-400">
                  {t("contactMethods.whatsapp")}
                </span>
                <span className="mt-1 block font-semibold text-white">
                  +52 33 1489 8447
                </span>
              </span>
            </a>
            <a
              href="mailto:hugovi1@yahoo.fr"
              className="flex min-h-14 items-center gap-3 text-sm text-slate-300 hover:text-white"
            >
              <span className="flex size-11 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-violet-300">
                <Mail size={19} aria-hidden="true" />
              </span>
              <span>
                <span className="block text-xs text-slate-400">
                  {t("contactMethods.email")}
                </span>
                <span className="mt-1 block font-semibold text-white">
                  hugovi1@yahoo.fr
                </span>
              </span>
            </a>
          </div>
          <div className="relative mt-8 aspect-[16/9] overflow-hidden rounded-2xl border border-white/10 lg:mt-auto lg:aspect-auto lg:min-h-[220px] lg:flex-1">
            <Image
              src="/home-about-workspace.png"
              alt={t("workspaceAlt")}
              fill
              sizes="(max-width: 1024px) 100vw, 40vw"
              className="object-cover"
            />
          </div>
        </aside>
        <form
          onSubmit={submit}
          className="relative grid content-start gap-5 overflow-hidden rounded-2xl border border-white/10 bg-[#0C1322]/80 p-6 shadow-[0_0_55px_rgba(124,58,237,0.10)] backdrop-blur-md sm:p-8 lg:p-10"
          noValidate={false}
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-20 -top-24 size-56 rounded-full bg-violet-600/10 blur-3xl"
          />
          <label className="text-xs font-bold text-slate-300">
            {t("form.name")}
            <input
              required
              type="text"
              name="name"
              placeholder={t("form.namePlaceholder")}
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? "name-error" : undefined}
              onChange={() =>
                setErrors((current) => ({ ...current, name: "" }))
              }
              className={fieldClass}
            />
            {errors.name && (
              <span
                id="name-error"
                className="mt-2 block text-xs text-rose-300"
              >
                {errors.name}
              </span>
            )}
          </label>
          <label className="text-xs font-bold text-slate-300">
            {t("form.company")}
            <input
              name="company"
              placeholder={t("form.companyPlaceholder")}
              className={fieldClass}
            />
          </label>
          <label className="text-xs font-bold text-slate-300">
            {t("form.email")}
            <input
              required
              type="email"
              name="email"
              placeholder={t("form.emailPlaceholder")}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? "email-error" : undefined}
              onChange={() =>
                setErrors((current) => ({ ...current, email: "" }))
              }
              className={fieldClass}
            />
            {errors.email && (
              <span
                id="email-error"
                className="mt-2 block text-xs text-rose-300"
              >
                {errors.email}
              </span>
            )}
          </label>
          <label className="text-xs font-bold text-slate-300">
            {t("form.projectType")}
            <select
              required
              name="projectType"
              aria-invalid={Boolean(errors.projectType)}
              aria-describedby={
                errors.projectType ? "projectType-error" : undefined
              }
              onChange={() =>
                setErrors((current) => ({ ...current, projectType: "" }))
              }
              className={fieldClass}
            >
              <option value="">—</option>
              <option>{t("services.web")}</option>
              <option>{t("services.seo")}</option>
              <option>{t("services.care")}</option>
              <option>{t("services.other")}</option>
            </select>
            {errors.projectType && (
              <span
                id="projectType-error"
                className="mt-2 block text-xs text-rose-300"
              >
                {errors.projectType}
              </span>
            )}
          </label>
          <label className="text-xs font-bold text-slate-300">
            {t("form.message")}
            <textarea
              required
              name="message"
              rows={5}
              placeholder={t("form.messagePlaceholder")}
              aria-invalid={Boolean(errors.message)}
              aria-describedby={errors.message ? "message-error" : undefined}
              onChange={() =>
                setErrors((current) => ({ ...current, message: "" }))
              }
              className={`${fieldClass} min-h-[140px] resize-y`}
            />
            {errors.message && (
              <span
                id="message-error"
                className="mt-2 block text-xs text-rose-300"
              >
                {errors.message}
              </span>
            )}
          </label>
          <div>
            <button
              type="submit"
              className="group flex min-h-12 w-full items-center justify-center gap-2 rounded-md bg-violet-600 px-5 py-3.5 text-sm font-bold text-white shadow-lg shadow-violet-600/25 transition-all duration-300 hover:-translate-y-0.5 hover:brightness-110"
            >
              {t("send")} <ArrowUpRight size={16} aria-hidden="true" />
            </button>
            {status === "prepared" && (
              <p role="status" className="mt-4 text-center text-sm text-violet-200">
                {t("mailPrepared")}
              </p>
            )}
            <p className="text-center text-xs leading-5 text-slate-500">
              {t("responseTime")}
            </p>
          </div>
        </form>
      </div>
    </section>
  );
}

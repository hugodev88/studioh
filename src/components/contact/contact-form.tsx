"use client";

import { useState, type FormEvent } from "react";
import Image from "next/image";
import { ArrowUpRight, Mail, Phone } from "lucide-react";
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
    "mt-2 w-full rounded-md border border-white/10 bg-white/[0.035] px-4 py-3 text-sm text-white outline-none transition-colors placeholder:text-slate-600 focus:border-violet-400";

  return (
    <section className="border-t border-white/[0.07] py-16 lg:py-20">
      <div className="site-container grid gap-12 lg:grid-cols-[0.75fr_1.25fr]">
        <aside>
          <h2 className="text-3xl font-bold">{t("intro.title")}</h2>
          <p className="mt-4 max-w-sm text-sm leading-6 text-slate-400">
            {t("intro.description")}
          </p>
          <div className="mt-8 space-y-5">
            <a
              href="mailto:hugovi1@yahoo.fr"
              className="flex min-h-11 items-center gap-3 text-sm text-slate-300 hover:text-white"
            >
              <Mail size={17} className="text-violet-400" /> hugovi1@yahoo.fr
            </a>
            <a
              href="tel:+523314898447"
              className="flex min-h-11 items-center gap-3 text-sm text-slate-300 hover:text-white"
            >
              <Phone size={17} className="text-violet-400" /> +52 33 1489 8447
            </a>
            <a
              href="https://wa.me/523314898447"
              target="_blank"
              rel="noreferrer"
              className="flex min-h-11 items-center gap-3 text-sm text-slate-300 hover:text-white"
            >
              <WhatsAppMark className="size-[17px] text-[#25D366]" />
              WhatsApp
            </a>
            <div className="relative mt-6 aspect-[16/8] overflow-hidden rounded-lg border border-white/[0.08]">
              <Image
                src="/contact-abstract-wave.png"
                alt=""
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
              />
            </div>
          </div>
        </aside>
        <form
          onSubmit={submit}
          className="grid gap-5 sm:grid-cols-2"
          noValidate={false}
        >
          <label className="text-xs font-bold text-slate-300">
            {t("form.name")}
            <input
              required
              name="name"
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
            <input name="company" className={fieldClass} />
          </label>
          <label className="text-xs font-bold text-slate-300">
            {t("form.email")}
            <input
              required
              type="email"
              name="email"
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
              <option>{t("services.redesign")}</option>
              <option>{t("services.seo")}</option>
              <option>{t("services.performance")}</option>
              <option>{t("services.maintenance")}</option>
              <option>{t("services.consulting")}</option>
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
          <label className="text-xs font-bold text-slate-300 sm:col-span-2">
            {t("form.message")}
            <textarea
              required
              name="message"
              rows={5}
              aria-invalid={Boolean(errors.message)}
              aria-describedby={errors.message ? "message-error" : undefined}
              onChange={() =>
                setErrors((current) => ({ ...current, message: "" }))
              }
              className={fieldClass}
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
          <div className="sm:col-span-2">
            <button
              type="submit"
              className="group flex min-h-11 items-center gap-2 rounded-md bg-violet-600 px-5 py-3.5 text-sm font-bold text-white hover:bg-violet-500"
            >
              {t("send")} <ArrowUpRight size={16} />
            </button>
            {status === "prepared" && (
              <p role="status" className="mt-4 text-sm text-violet-200">
                {t("mailPrepared")}
              </p>
            )}
          </div>
        </form>
      </div>
    </section>
  );
}

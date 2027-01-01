"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import Image from "next/image";
import { ArrowUpRight, Mail } from "lucide-react";
import { useTranslations } from "next-intl";
import { WhatsAppMark } from "@/components/ui/whatsapp-mark";

export function ContactForm() {
  const t = useTranslations("Contact");
  const [status, setStatus] = useState<"idle" | "prepared">("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [privacyOpen, setPrivacyOpen] = useState(false);
  const privacyDialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = privacyDialogRef.current;
    if (!dialog) return;

    if (privacyOpen && !dialog.open) dialog.showModal();
    if (!privacyOpen && dialog.open) dialog.close();
  }, [privacyOpen]);

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const values = {
      name: String(form.get("name") ?? "").trim(),
      email: String(form.get("email") ?? "").trim(),
      phone: String(form.get("phone") ?? "").trim(),
      company: String(form.get("company") ?? "").trim(),
      projectType: String(form.get("projectType") ?? "").trim(),
      message: String(form.get("message") ?? "").trim(),
      privacyAccepted: form.get("privacyAccepted") === "on",
    };
    const nextErrors: Record<string, string> = {};
    if (!values.name) nextErrors.name = t("validation.name");
    if (!values.email) nextErrors.email = t("validation.email");
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email))
      nextErrors.email = t("validation.emailInvalid");
    if (
      values.phone &&
      (!/^\+?[\d\s().-]+$/.test(values.phone) ||
        values.phone.replace(/\D/g, "").length < 7 ||
        values.phone.replace(/\D/g, "").length > 15)
    )
      nextErrors.phone = t("validation.phoneInvalid");
    if (!values.projectType)
      nextErrors.projectType = t("validation.projectType");
    if (!values.message) nextErrors.message = t("validation.message");
    if (!values.privacyAccepted)
      nextErrors.privacyAccepted = t("validation.privacyAccepted");
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) return;

    const body = [
      `${t("form.name")}: ${values.name}`,
      `${t("form.email")}: ${values.email}`,
      `${t("form.phone")}: ${values.phone || "-"}`,
      `${t("form.company")}: ${values.company || "-"}`,
      `${t("form.projectType")}: ${values.projectType}`,
      `${t("privacy.acceptance")}: ${t("privacy.accepted")}`,
      "",
      values.message,
    ].join("\n");
    setStatus("prepared");
    window.location.href = `mailto:studioh.soluciones@gmail.com?subject=${encodeURIComponent(`${t("mailSubject")} — ${values.name}`)}&body=${encodeURIComponent(body)}`;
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
              href="mailto:studioh.soluciones@gmail.com"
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
                  studioh.soluciones@gmail.com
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
          className="contact-form relative grid content-start gap-5 overflow-hidden rounded-2xl border border-white/10 bg-[#0C1322]/80 p-6 shadow-[0_0_55px_rgba(124,58,237,0.10)] backdrop-blur-md sm:p-8 lg:p-10"
          noValidate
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
            {t("form.phone")}
            <input
              type="tel"
              name="phone"
              autoComplete="tel"
              placeholder={t("form.phonePlaceholder")}
              aria-invalid={Boolean(errors.phone)}
              aria-describedby={errors.phone ? "phone-error" : undefined}
              onChange={() =>
                setErrors((current) => ({ ...current, phone: "" }))
              }
              className={fieldClass}
            />
            {errors.phone && (
              <span
                id="phone-error"
                className="mt-2 block text-xs text-rose-300"
              >
                {errors.phone}
              </span>
            )}
          </label>
          <label className="text-xs font-bold text-slate-300">
            {t("form.projectType")}
            <select
              required
              name="projectType"
              defaultValue=""
              aria-invalid={Boolean(errors.projectType)}
              aria-describedby={
                errors.projectType ? "projectType-error" : undefined
              }
              onChange={() =>
                setErrors((current) => ({ ...current, projectType: "" }))
              }
              className={`${fieldClass} bg-slate-900 [color-scheme:dark]`}
              style={{ backgroundColor: "#0f172a", colorScheme: "dark" }}
            >
              <option
                value=""
                disabled
                className="bg-slate-900 text-white"
              >
                {t("form.projectTypePlaceholder")}
              </option>
              <option
                value={t("services.planStart")}
                className="bg-slate-900 text-white"
              >
                {t("services.planStart")}
              </option>
              <option
                value={t("services.planEssential")}
                className="bg-slate-900 text-white"
              >
                {t("services.planEssential")}
              </option>
              <option
                value={t("services.planPremium")}
                className="bg-slate-900 text-white"
              >
                {t("services.planPremium")}
              </option>
              <option
                value={t("services.web")}
                className="bg-slate-900 text-white"
              >
                {t("services.web")}
              </option>
              <option
                value={t("services.seo")}
                className="bg-slate-900 text-white"
              >
                {t("services.seo")}
              </option>
              <option
                value={t("services.care")}
                className="bg-slate-900 text-white"
              >
                {t("services.care")}
              </option>
              <option
                value={t("services.other")}
                className="bg-slate-900 text-white"
              >
                {t("services.other")}
              </option>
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
            <label className="flex items-start gap-3 text-xs leading-5 text-slate-300">
              <input
                required
                type="checkbox"
                name="privacyAccepted"
                aria-invalid={Boolean(errors.privacyAccepted)}
                aria-describedby={
                  errors.privacyAccepted ? "privacy-error" : undefined
                }
                onChange={() =>
                  setErrors((current) => ({
                    ...current,
                    privacyAccepted: "",
                  }))
                }
                className="mt-1 size-4 shrink-0 accent-violet-500"
              />
              <span>
                {t("privacy.acceptPrefix")}{" "}
                <a
                  href="#privacy-notice"
                  onClick={(event) => {
                    event.preventDefault();
                    setPrivacyOpen(true);
                  }}
                  className="font-semibold text-violet-300 underline decoration-violet-400/60 underline-offset-2 hover:text-violet-200"
                >
                  {t("privacy.link")}
                </a>
                .
              </span>
            </label>
            {errors.privacyAccepted && (
              <span
                id="privacy-error"
                className="mt-2 block text-xs text-rose-300"
              >
                {errors.privacyAccepted}
              </span>
            )}
          </div>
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
          <dialog
            ref={privacyDialogRef}
            id="privacy-notice"
            aria-labelledby="privacy-title"
            onCancel={(event) => {
              event.preventDefault();
              setPrivacyOpen(false);
            }}
            onKeyDown={(event) => {
              if (event.key === "Escape") {
                event.preventDefault();
                setPrivacyOpen(false);
              }
            }}
            onClose={() => setPrivacyOpen(false)}
            onClick={(event) => {
              if (event.target === event.currentTarget) setPrivacyOpen(false);
            }}
            className="m-auto w-[min(36rem,calc(100%-2rem))] rounded-2xl border border-white/10 bg-[#0C1322] p-6 text-white shadow-2xl backdrop:bg-black/70 sm:p-8"
          >
            <h2 id="privacy-title" className="text-lg font-bold">
              {t("privacy.title")}
            </h2>
            <p className="mt-4 text-sm leading-6 text-slate-300">
              {t("privacy.notice")}
            </p>
            <button
              type="button"
              onClick={() => setPrivacyOpen(false)}
              className="mt-6 min-h-11 rounded-md bg-violet-600 px-4 py-2 text-sm font-bold text-white transition-colors hover:bg-violet-500"
            >
              {t("privacy.close")}
            </button>
          </dialog>
        </form>
      </div>
    </section>
  );
}

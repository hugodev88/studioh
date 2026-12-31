import { ContactForm } from "@/components/contact/contact-form";
import { getTranslations } from "next-intl/server";

export default async function ContactPage() {
  const t = await getTranslations("Contact");
  return (
    <main className="relative isolate overflow-hidden bg-[#060A12]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_80%_35%,rgba(124,58,237,0.12),transparent_45%),radial-gradient(ellipse_at_10%_70%,rgba(91,33,182,0.08),transparent_45%)]"
      />
      <header className="site-container pt-16 text-center sm:pt-20 lg:pt-24">
        <p className="mb-5 flex items-center justify-center gap-3 text-[10px] font-bold uppercase tracking-[0.2em] text-violet-300 sm:text-xs">
          <span className="h-px w-8 bg-violet-400" aria-hidden="true" />
          {t("pageEyebrow")}
          <span className="h-px w-8 bg-violet-400" aria-hidden="true" />
        </p>
        <h1 className="mx-auto max-w-4xl text-[clamp(2.4rem,5.5vw,4.4rem)] font-bold leading-[1.02] tracking-[-0.055em] text-white">
          {t("pageTitle")}{" "}
          <span className="text-[#A78BFA]">{t("pageTitleHighlight")}</span>
        </h1>
        <p className="mx-auto mt-5 max-w-2xl text-sm leading-6 text-slate-400 sm:text-base sm:leading-7">
          {t("pageDescription")}
        </p>
      </header>
      <ContactForm />
    </main>
  );
}

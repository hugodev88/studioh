import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { WhatsAppMark } from "@/components/ui/whatsapp-mark";
import { Mail, Phone } from "lucide-react";
import Image from "next/image";

export function Footer() {
  const locale = useLocale();
  const t = useTranslations("Footer");
  return (
    <footer className="border-t border-white/[0.07] bg-[#090d16]">
      <div className="site-container grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-[1.25fr_0.65fr_1fr_1fr]">
        <div>
          <Image
            src="/studioh-logo.png"
            alt="STUDIO H"
            width={2048}
            height={658}
            className="mb-5 h-10 w-auto object-contain"
          />
          <p className="max-w-xs text-sm leading-6 text-slate-400">
            {t("description")}
          </p>
        </div>
        <div>
          <h2 className="mb-5 text-xs font-bold uppercase tracking-[0.18em] text-violet-300">
            {t("navigation")}
          </h2>
          <div className="flex flex-col gap-3 text-sm text-slate-400">
            <Link href="/" className="hover:text-white">
              {t("home")}
            </Link>
            <Link
              href={locale === "es" ? "/servicios" : "/services"}
              className="hover:text-white"
            >
              {t("services")}
            </Link>
            <Link
              href={locale === "es" ? "/proyectos" : "/projects"}
              className="hover:text-white"
            >
              {t("projects")}
            </Link>
            <Link
              href={locale === "es" ? "/nosotros" : "/about"}
              className="hover:text-white"
            >
              {t("about")}
            </Link>
          </div>
        </div>
        <div>
          <h2 className="mb-5 text-xs font-bold uppercase tracking-[0.18em] text-violet-300">
            {t("offer")}
          </h2>
          <div className="flex flex-col gap-3 text-sm text-slate-400">
            <Link
              href={locale === "es" ? "/servicios" : "/services"}
              className="hover:text-white"
            >
              {t("web")}
            </Link>
            <span>{t("seo")}</span>
            <span>{t("redesign")}</span>
            <span>{t("performance")}</span>
            <span>{t("maintenance")}</span>
            <span>{t("consulting")}</span>
          </div>
        </div>
        <div>
          <h2 className="mb-5 text-xs font-bold uppercase tracking-[0.18em] text-violet-300">
            {t("contact")}
          </h2>
          <div className="flex flex-col gap-3 text-sm">
            <a
              href="tel:+523314898447"
              className="inline-flex min-h-11 items-center gap-2 text-slate-300 hover:text-white"
            >
              <Phone size={16} aria-hidden="true" className="shrink-0 text-violet-300" />
              +52 33 1489 8447
            </a>
            <a
              href="https://wa.me/523314898447"
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-11 items-center gap-2 text-slate-300 hover:text-white"
            >
              <WhatsAppMark className="size-4 shrink-0 text-[#25D366]" />
              WhatsApp
            </a>
            <a
              href="mailto:studioh.soluciones@gmail.com"
              className="inline-flex min-h-11 items-center gap-2 break-all text-slate-300 hover:text-white"
            >
              <Mail size={16} aria-hidden="true" className="shrink-0 text-violet-300" />
              studioh.soluciones@gmail.com
            </a>
          </div>
        </div>
      </div>
      <div className="site-container flex flex-col gap-2 border-t border-white/[0.07] py-5 text-xs text-slate-500 sm:flex-row sm:justify-between">
        <span>© {new Date().getFullYear()} STUDIO H</span>
        <span>{t("rights")}</span>
      </div>
    </footer>
  );
}

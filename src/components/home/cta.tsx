import { ArrowUpRight, Mail, Phone } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { WhatsAppMark } from "@/components/ui/whatsapp-mark";

export function CTA() {
  const locale = useLocale();
  const t = useTranslations("Home.cta");
  return (
    <section className="py-16 lg:py-20">
      <div className="site-container">
        <div className="relative overflow-hidden rounded-xl border border-violet-400/20 bg-gradient-to-r from-[#171d3b] via-[#20264a] to-[#171d3b] px-7 py-10 lg:px-12 lg:py-12">
          <div className="absolute right-[-80px] top-[-150px] h-72 w-72 rotate-45 border border-violet-300/20" />
          <div className="relative flex flex-col gap-7 sm:flex-row sm:items-center sm:justify-between">
            <div><h2 className="text-3xl font-bold tracking-tight sm:text-4xl">{t("title")}</h2><p className="mt-2 text-sm text-slate-300">{t("description")}</p></div>
            <div className="flex shrink-0 flex-col gap-3">
              <Link href={locale === "es" ? "/contacto" : "/contact"} className="group flex w-fit items-center gap-2 rounded-md bg-violet-600 px-5 py-3.5 text-sm font-bold text-white hover:bg-violet-500">
                {t("button")} <ArrowUpRight size={16} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Link>
              <a
                href="https://wa.me/523314898447"
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-slate-200 hover:text-white"
              >
                <WhatsAppMark className="size-5 text-[#25D366]" />
                WhatsApp
              </a>
              <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-300">
                <a href="tel:+523314898447" className="inline-flex min-h-11 items-center gap-2 hover:text-white">
                  <Phone size={15} aria-hidden="true" className="text-violet-300" />
                  +52 33 1489 8447
                </a>
                <a href="mailto:studioh.soluciones@gmail.com" className="inline-flex min-h-11 items-center gap-2 hover:text-white">
                  <Mail size={15} aria-hidden="true" className="text-violet-300" />
                  studioh.soluciones@gmail.com
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

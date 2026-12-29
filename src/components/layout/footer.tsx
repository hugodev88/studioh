import { ArrowUpRight } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";

export function Footer() {
  const locale = useLocale();
  const t = useTranslations("Footer");
  return (
    <footer className="border-t border-white/[0.07] bg-[#090d16]">
      <div className="site-container grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-[1.4fr_0.7fr_0.9fr_1fr]">
        <div>
          <div className="mb-5 text-xl font-black"><span className="mr-1 font-light italic text-violet-400">{"//"}</span>STUDIO H</div>
          <p className="max-w-xs text-sm leading-6 text-slate-400">{t("description")}</p>
        </div>
        <div>
          <h2 className="mb-5 text-xs font-bold uppercase tracking-[0.18em] text-violet-300">{t("navigation")}</h2>
          <div className="flex flex-col gap-3 text-sm text-slate-400">
            <Link href="/" className="hover:text-white">{t("home")}</Link>
            <Link href={locale === "es" ? "/servicios" : "/services"} className="hover:text-white">{t("services")}</Link>
            <Link href={locale === "es" ? "/proyectos" : "/projects"} className="hover:text-white">{t("projects")}</Link>
            <Link href={locale === "es" ? "/nosotros" : "/about"} className="hover:text-white">{t("about")}</Link>
          </div>
        </div>
        <div>
          <h2 className="mb-5 text-xs font-bold uppercase tracking-[0.18em] text-violet-300">{t("offer")}</h2>
          <div className="flex flex-col gap-3 text-sm text-slate-400">
            <span>{t("web")}</span><span>{t("landing")}</span><span>SEO</span><span>{t("support")}</span>
          </div>
        </div>
        <div>
          <h2 className="mb-5 text-xs font-bold uppercase tracking-[0.18em] text-violet-300">{t("contact")}</h2>
          <Link href={locale === "es" ? "/contacto" : "/contact"} className="group flex items-center gap-2 text-sm text-slate-300 hover:text-white">
            {t("talk")} <ArrowUpRight size={15} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </Link>
        </div>
      </div>
      <div className="site-container flex flex-col gap-2 border-t border-white/[0.07] py-5 text-xs text-slate-500 sm:flex-row sm:justify-between">
        <span>© {new Date().getFullYear()} STUDIO H</span><span>{t("rights")}</span>
      </div>
    </footer>
  );
}

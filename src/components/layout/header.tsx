"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowDown, ArrowUpRight, Menu, X } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { Link, usePathname, useRouter } from "@/i18n/navigation";

const routes = [
  { es: "/", en: "/", key: "home" },
  { es: "/servicios", en: "/services", key: "services" },
  { es: "/proyectos", en: "/projects", key: "projects" },
  { es: "/nosotros", en: "/about", key: "about" },
  { es: "/contacto", en: "/contact", key: "contact" },
] as const;

export function Header() {
  const [open, setOpen] = useState(false);
  const [languageOpen, setLanguageOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const menuTriggerRef = useRef<HTMLButtonElement>(null);
  const languageRef = useRef<HTMLDivElement>(null);
  const languageTriggerRef = useRef<HTMLButtonElement>(null);
  const locale = useLocale();
  const t = useTranslations("Header");
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    if (!open && !languageOpen) return;

    const closeOnOutsideClick = (event: PointerEvent) => {
      if (!(event.target instanceof Node)) return;
      if (!languageRef.current?.contains(event.target)) setLanguageOpen(false);
      if (!headerRef.current?.contains(event.target)) setOpen(false);
    };
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape" && languageOpen) {
        event.preventDefault();
        setLanguageOpen(false);
        languageTriggerRef.current?.focus();
      } else if (event.key === "Escape" && open) {
        event.preventDefault();
        setOpen(false);
        menuTriggerRef.current?.focus();
      }
    };

    document.addEventListener("pointerdown", closeOnOutsideClick);
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("pointerdown", closeOnOutsideClick);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [languageOpen, open]);

  const switchLocale = (next: "es" | "en") => {
    if (next !== locale) {
      const current = routes.find(
        (route) => route[locale as "es" | "en"] === pathname,
      );
      router.replace(current?.[next] ?? "/", { locale: next });
    }
    setLanguageOpen(false);
    setOpen(false);
  };

  return (
    <header
      ref={headerRef}
      onBlur={(event) => {
        const nextFocusedElement = event.relatedTarget;
        if (
          !(nextFocusedElement instanceof Node) ||
          !event.currentTarget.contains(nextFocusedElement)
        ) {
          setOpen(false);
          setLanguageOpen(false);
        } else if (!languageRef.current?.contains(nextFocusedElement)) {
          setLanguageOpen(false);
        }
      }}
      className="header-shell sticky top-0 z-50 border-b border-white/[0.07] bg-[#0b0f19]/90 backdrop-blur-xl"
    >
      <div
        className="site-container header-layout"
        data-menu-open={open}
      >
        <Link
          href="/"
          aria-label="STUDIO H"
          className="flex w-fit items-center"
        >
          <Image
            src="/studioh-logo.png"
            alt="STUDIO H"
            width={2048}
            height={658}
            priority
            className="h-10 w-auto object-contain"
          />
        </Link>

        <button
          ref={menuTriggerRef}
          type="button"
          aria-label={open ? t("closeMenu") : t("openMenu")}
          aria-expanded={open}
          aria-controls="header-menu"
          onClick={() => setOpen(!open)}
          className="header-menu-toggle rounded-md p-2 text-white"
        >
          {open ? <X /> : <Menu />}
        </button>

        <div id="header-menu" className="header-menu">
          <nav className="header-nav" aria-label="Primary navigation">
            {routes
              .filter((route) => route.key !== "about")
              .map((route) => {
                const href = route[locale as "es" | "en"];
                const active = pathname === href;
                return (
                  <Link
                    key={route.key}
                    href={href}
                    aria-current={active ? "page" : undefined}
                    onClick={() => setOpen(false)}
                    className={`header-nav-link relative font-medium transition-colors ${active ? "text-white" : "text-slate-200 hover:text-white"}`}
                  >
                    {t(`navigation.${route.key}`)}
                    {active && <span className="header-active-indicator" />}
                  </Link>
                );
              })}
          </nav>

          <div className="header-controls">
            <div className="header-language" ref={languageRef}>
              <button
                ref={languageTriggerRef}
                type="button"
                aria-label={
                  locale === "es" ? "Seleccionar idioma" : "Select language"
                }
                aria-expanded={languageOpen}
                aria-controls="header-language-menu"
                onClick={() => setLanguageOpen(!languageOpen)}
                className="flex h-11 items-center gap-1 px-2 text-sm font-bold text-white"
              >
                {locale.toUpperCase()}{" "}
                <ArrowDown
                  size={12}
                  className={languageOpen ? "rotate-180" : ""}
                />
              </button>
              <div
                id="header-language-menu"
                role="group"
                hidden={!languageOpen}
                aria-label={
                  locale === "es"
                    ? "Idiomas disponibles"
                    : "Available languages"
                }
                className="header-language-options rounded-md border border-white/10 bg-[#151b2b] p-1 shadow-xl"
              >
                <button
                  type="button"
                  aria-pressed={locale === "es"}
                  onClick={() => switchLocale("es")}
                  className="w-full rounded px-3 py-2 text-left text-sm text-slate-200 hover:bg-white/5"
                >
                  Español
                </button>
                <button
                  type="button"
                  aria-pressed={locale === "en"}
                  onClick={() => switchLocale("en")}
                  className="w-full rounded px-3 py-2 text-left text-sm text-slate-200 hover:bg-white/5"
                >
                  English
                </button>
              </div>
            </div>
            <Link
              href={locale === "es" ? "/contacto" : "/contact"}
              onClick={() => setOpen(false)}
              className="header-cta inline-flex items-center gap-2 rounded-md bg-violet-600 px-4 py-2.5 text-xs font-bold text-white shadow-[0_8px_30px_rgba(99,102,241,.25)] transition-colors hover:bg-violet-500"
            >
              {t("contact")} <ArrowUpRight size={14} />
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}

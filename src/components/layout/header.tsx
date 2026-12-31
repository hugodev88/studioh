"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowDown, ArrowUpRight, Menu, Phone, X } from "lucide-react";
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
  const languageRef = useRef<HTMLDivElement>(null);
  const languageTriggerRef = useRef<HTMLButtonElement>(null);
  const locale = useLocale();
  const t = useTranslations("Header");
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    if (!languageOpen) return;

    const closeOnOutsideClick = (event: PointerEvent) => {
      if (
        event.target instanceof Node &&
        !languageRef.current?.contains(event.target)
      ) {
        setLanguageOpen(false);
      }
    };
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setLanguageOpen(false);
        languageTriggerRef.current?.focus();
      }
    };

    document.addEventListener("pointerdown", closeOnOutsideClick);
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("pointerdown", closeOnOutsideClick);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [languageOpen]);

  const switchLocale = (next: "es" | "en") => {
    if (next === locale) return setLanguageOpen(false);
    const current = routes.find(
      (route) => route[locale as "es" | "en"] === pathname,
    );
    router.replace(current?.[next] ?? "/", { locale: next });
    setLanguageOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-white/[0.07] bg-[#0b0f19]/90 backdrop-blur-xl">
      <div className="site-container grid h-16 grid-cols-[1fr_auto] items-center lg:h-[76px] lg:grid-cols-[auto_1fr_auto]">
        <Link
          href="/"
          aria-label="STUDIO H"
          className="flex w-fit items-center gap-1.5 text-lg font-black tracking-[0.04em] text-white"
        >
          <span>STUDIO</span>
          <Image
            src="/h-logo.png"
            alt=""
            width={40}
            height={40}
            priority
            className="size-9 object-contain"
          />
        </Link>

        <nav
          className="hidden items-center justify-self-center gap-7 xl:flex"
          aria-label="Primary navigation"
        >
          {routes.slice(0, 4).map((route) => {
            const href = route[locale as "es" | "en"];
            const active = pathname === href;
            return (
              <Link
                key={route.key}
                href={href}
                className={`relative py-2 text-[17px] font-medium transition-colors ${active ? "text-white" : "text-slate-200 hover:text-white"}`}
              >
                {t(`navigation.${route.key}`)}
                {active && (
                  <span className="absolute inset-x-0 -bottom-[21px] h-0.5 bg-violet-400" />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center justify-self-end gap-1 sm:gap-2 lg:col-start-3">
          <a
            href="tel:+523314898447"
            aria-label="+52 33 1489 8447"
            className="hidden h-11 items-center gap-2 text-sm font-semibold text-white transition-colors hover:text-violet-200 xl:flex"
          >
            <Phone size={16} aria-hidden="true" className="text-violet-300" />
            +52 33 1489 8447
          </a>
          <div className="relative" ref={languageRef}>
            <button
              ref={languageTriggerRef}
              type="button"
              aria-label={
                locale === "es" ? "Seleccionar idioma" : "Select language"
              }
              aria-expanded={languageOpen}
              aria-haspopup="menu"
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
            {languageOpen && (
              <div
                id="header-language-menu"
                role="menu"
                aria-label={
                  locale === "es"
                    ? "Idiomas disponibles"
                    : "Available languages"
                }
                className="absolute right-0 mt-2 w-36 rounded-md border border-white/10 bg-[#151b2b] p-1 shadow-xl"
              >
                <button
                  type="button"
                  role="menuitemradio"
                  aria-checked={locale === "es"}
                  onClick={() => switchLocale("es")}
                  className="w-full rounded px-3 py-2 text-left text-sm text-slate-200 hover:bg-white/5"
                >
                  Español
                </button>
                <button
                  type="button"
                  role="menuitemradio"
                  aria-checked={locale === "en"}
                  onClick={() => switchLocale("en")}
                  className="w-full rounded px-3 py-2 text-left text-sm text-slate-200 hover:bg-white/5"
                >
                  English
                </button>
              </div>
            )}
          </div>
          <Link
            href={locale === "es" ? "/contacto" : "/contact"}
            className="hidden items-center gap-2 rounded-md bg-violet-600 px-4 py-2.5 text-xs font-bold text-white shadow-[0_8px_30px_rgba(99,102,241,.25)] transition-colors hover:bg-violet-500 lg:flex"
          >
            {t("contact")} <ArrowUpRight size={14} />
          </Link>
          <button
            type="button"
            aria-label={open ? t("closeMenu") : t("openMenu")}
            onClick={() => setOpen(!open)}
            className="p-2 text-white lg:hidden"
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
      {open && (
        <nav className="border-t border-white/[0.07] bg-[#0b0f19] px-4 py-5 lg:hidden">
          <div className="mx-auto flex max-w-xl flex-col gap-1">
            {routes.map((route) => (
              <Link
                key={route.key}
                href={route[locale as "es" | "en"]}
                onClick={() => setOpen(false)}
                className="rounded-md px-3 py-3 text-sm text-slate-200 hover:bg-white/5"
              >
                {t(`navigation.${route.key}`)}
              </Link>
            ))}
            <a
              href="tel:+523314898447"
              className="flex min-h-11 items-center gap-2 rounded-md px-3 py-3 text-sm text-violet-200"
            >
              <Phone size={16} aria-hidden="true" />
              +52 33 1489 8447
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}

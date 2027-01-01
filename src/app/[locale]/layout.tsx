import type { Metadata } from "next";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { getMessages, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { Plus_Jakarta_Sans } from "next/font/google";
import { MessageSquareMore } from "lucide-react";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { WhatsAppMark } from "@/components/ui/whatsapp-mark";
import { routing } from "@/i18n/routing";
import "../globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  display: "swap",
});

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export const metadata: Metadata = {
  title: {
    default: "STUDIO H | Diseño y Desarrollo Digital",
    template: "%s | STUDIO H",
  },
  description:
    "Estudio independiente de diseño y desarrollo digital especializado en sitios web para empresas de ingeniería y servicios técnicos.",
};

export default async function LocaleLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}>) {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  setRequestLocale(locale);
  const messages = await getMessages();

  return (
    <html lang={locale}>
      <body className={`${plusJakartaSans.variable} antialiased`}>
        <NextIntlClientProvider messages={messages}>
          <Header />
          {children}
          <Footer />
          <div className="fixed bottom-5 right-4 z-40 sm:bottom-6 sm:right-6">
            <a
              href="https://wa.me/523314898447"
              target="_blank"
              rel="noreferrer"
              aria-label={
                locale === "es"
                  ? "Contactar por WhatsApp"
                  : "Contact via WhatsApp"
              }
              className="peer flex size-16 items-center justify-center rounded-full border border-emerald-400/80 bg-slate-950/90 text-[#25D366] shadow-[0_0_0_4px_rgba(99,102,241,.18),0_0_24px_rgba(34,197,94,.2)] transition-transform hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-violet-300"
            >
              <WhatsAppMark className="size-7" />
            </a>
            <div
              aria-hidden="true"
              className="invisible pointer-events-none absolute bottom-0 right-[calc(100%+0.75rem)] w-max max-w-[calc(100vw-5.5rem)] rounded-2xl border border-violet-300/20 bg-slate-950/90 p-4 opacity-0 shadow-[0_12px_36px_rgba(0,0,0,.35)] backdrop-blur-md transition duration-200 after:absolute after:-right-1.5 after:top-1/2 after:size-3 after:-translate-y-1/2 after:rotate-45 after:border-r after:border-t after:border-violet-300/20 after:bg-slate-950/90 after:content-[''] peer-hover:visible peer-hover:opacity-100 peer-focus-visible:visible peer-focus-visible:opacity-100 peer-active:invisible peer-active:opacity-0 sm:max-w-[min(40rem,calc(100vw-8rem))] sm:px-6"
            >
              <div className="flex items-start gap-3">
                <MessageSquareMore className="mt-0.5 size-4 shrink-0 text-emerald-400" />
                <div>
                  <p className="text-sm font-semibold text-emerald-400 sm:text-base">
                    {locale === "es"
                      ? "¿Tienes dudas? Conversemos"
                      : "Questions? Let's talk"}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-slate-300 sm:text-sm">
                    {locale === "es"
                      ? "Escríbenos por WhatsApp · Te atendemos al instante"
                      : "Message us on WhatsApp · We’re here to help"}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}

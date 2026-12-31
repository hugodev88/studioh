import type { Metadata } from "next";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { getMessages, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { Plus_Jakarta_Sans } from "next/font/google";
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
          <a
            href="https://wa.me/523314898447"
            target="_blank"
            rel="noreferrer"
            aria-label={locale === "es" ? "Contactar por WhatsApp" : "Contact via WhatsApp"}
            className="fixed bottom-5 right-4 z-40 flex size-12 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_10px_30px_rgba(0,0,0,.35)] transition-transform hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-300 sm:bottom-6 sm:right-6"
          >
            <WhatsAppMark className="size-7" />
          </a>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}

import { PageHero } from "@/components/shared/page-hero";
import { ContactForm } from "@/components/contact/contact-form";
import { getTranslations } from "next-intl/server";
export default async function ContactPage() {
  const t = await getTranslations("Contact");
  return <main><PageHero eyebrow={t("eyebrow")} title={t("title")} highlighted={t("highlight")} description={t("description")} /><ContactForm /></main>;
}

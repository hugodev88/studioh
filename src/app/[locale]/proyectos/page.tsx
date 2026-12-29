import { PageHero } from "@/components/shared/page-hero";
import { ProjectFilter } from "@/components/projects/project-filter";
import { getTranslations } from "next-intl/server";
export default async function ProjectsPage() {
  const t = await getTranslations("Projects");
  return <main><PageHero eyebrow={t("eyebrow")} title={t("title")} highlighted={t("highlight")} description={t("description")} /><ProjectFilter /></main>;
}

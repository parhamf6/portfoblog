"use client";
import { use } from "react";
import { ProjectShowcase } from "@/features/project/subpages/project-page";
import { PortfoblogData, PortfoblogDataFa } from "@/lib/data/projects/portfoblog";
import { getProjectData } from "@/lib/data/projects/get-project-data";

export default function PortfoblogPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = use(params);
  const project = getProjectData(PortfoblogData, PortfoblogDataFa, locale);
  return <ProjectShowcase project={project} />;
}

"use client";
import { use } from "react";
import { ProjectShowcase } from "@/features/project/subpages/project-page";
import { SecurityPlaybookData, SecurityPlaybookDataFa } from "@/lib/data/projects/sec-playbook";
import { getProjectData } from "@/lib/data/projects/get-project-data";

export default function SecurityPlaybookPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = use(params);
  const project = getProjectData(SecurityPlaybookData, SecurityPlaybookDataFa, locale);
  return <ProjectShowcase project={project} />;
}

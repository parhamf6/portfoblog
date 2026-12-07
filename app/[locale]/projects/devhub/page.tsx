"use client";
import { use } from "react";
import { ProjectShowcase } from "@/features/project/subpages/project-page";
import { DevhubData, DevhubDataFa } from "@/lib/data/projects/devhub";
import { getProjectData } from "@/lib/data/projects/get-project-data";

export default function DevhubPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = use(params);
  const project = getProjectData(DevhubData, DevhubDataFa, locale);
  return <ProjectShowcase project={project} />;
}

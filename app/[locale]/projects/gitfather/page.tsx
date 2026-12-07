"use client";
import { use } from "react";
import { ProjectShowcase } from "@/features/project/subpages/project-page";
import { GitfatherData, GitfatherDataFa } from "@/lib/data/projects/gitfather";
import { getProjectData } from "@/lib/data/projects/get-project-data";

export default function GitfatherPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = use(params);
  const project = getProjectData(GitfatherData, GitfatherDataFa, locale);
  return <ProjectShowcase project={project} />;
}

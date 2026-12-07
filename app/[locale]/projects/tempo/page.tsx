"use client";
import { use } from "react";
import { ProjectShowcase } from "@/features/project/subpages/project-page";
import { TempoData, TempoDataFa } from "@/lib/data/projects/tempo";
import { getProjectData } from "@/lib/data/projects/get-project-data";

export default function TempoPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = use(params);
  const project = getProjectData(TempoData, TempoDataFa, locale);
  return <ProjectShowcase project={project} />;
}

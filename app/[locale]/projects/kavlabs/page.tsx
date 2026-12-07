"use client";
import { use } from "react";
import { ProjectShowcase } from "@/features/project/subpages/project-page";
import { KavLabsData, KavLabsDataFa } from "@/lib/data/projects/kavlabs";
import { getProjectData } from "@/lib/data/projects/get-project-data";

export default function KavLabsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = use(params);
  const project = getProjectData(KavLabsData, KavLabsDataFa, locale);
  return <ProjectShowcase project={project} />;
}

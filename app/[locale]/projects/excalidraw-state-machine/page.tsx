"use client";
import { use } from "react";
import { ProjectShowcase } from "@/features/project/subpages/project-page";
import { ExcalidrawStateMachineData, ExcalidrawStateMachineDataFa } from "@/lib/data/projects/excalidraw-state-machine";
import { getProjectData } from "@/lib/data/projects/get-project-data";

export default function ExcalidrawStateMachinePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = use(params);
  const project = getProjectData(ExcalidrawStateMachineData, ExcalidrawStateMachineDataFa, locale);
  return <ProjectShowcase project={project} />;
}

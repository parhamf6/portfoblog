"use client";
import { use } from "react";
import { ProjectShowcase } from "@/features/project/subpages/project-page";
import { PythonExercisesData, PythonExercisesDataFa } from "@/lib/data/projects/python-exercises";
import { getProjectData } from "@/lib/data/projects/get-project-data";

export default function PythonExercisesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = use(params);
  const project = getProjectData(PythonExercisesData, PythonExercisesDataFa, locale);
  return <ProjectShowcase project={project} />;
}

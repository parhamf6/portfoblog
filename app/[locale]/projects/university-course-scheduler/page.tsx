"use client";
import { use } from "react";
import { ProjectShowcase } from "@/features/project/subpages/project-page";
import { UniversityCourseSchedulerData, UniversityCourseSchedulerDataFa } from "@/lib/data/projects/university-course-scheduler";
import { getProjectData } from "@/lib/data/projects/get-project-data";

export default function UniversityCourseSchedulerPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = use(params);
  const project = getProjectData(UniversityCourseSchedulerData, UniversityCourseSchedulerDataFa, locale);
  return <ProjectShowcase project={project} />;
}

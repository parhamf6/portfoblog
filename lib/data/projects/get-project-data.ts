import type { ProjectData, ProjectDataFa } from "@/types/project"

/**
 * Picks the case-study data for the active locale. The English object is the
 * base (it carries every field the type requires, including icons); the
 * Persian object only overrides the user-facing copy rendered by
 * ProjectShowcase.
 */
export function getProjectData(
  en: ProjectData,
  fa: ProjectDataFa | undefined,
  locale: string,
): ProjectData {
  if (locale !== "fa" || !fa) return en

  return {
    ...en,
    tagline: fa.tagline,
    duration: fa.duration,
    role: fa.role,
    status: fa.status,
    quickSummary: {
      problem: { ...en.quickSummary.problem, ...fa.quickSummary.problem },
      solution: { ...en.quickSummary.solution, ...fa.quickSummary.solution },
      impact: { ...en.quickSummary.impact, ...fa.quickSummary.impact },
    },
    keyFeatures: fa.keyFeatures,
  }
}

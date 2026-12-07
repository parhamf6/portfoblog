// types/project.ts
export type ProjectType = "webapp" | "other" | "playbook" | "plugin"
import type { Icon } from "@phosphor-icons/react"

export interface Project {
  id: number
  title: string
  description: string
  /** Persian description; falls back to `description` when missing. */
  descriptionFa?: string
  image: string
  tags: string[]
  type: ProjectType
  demoUrl?: string
  githubUrl?: string
  slug: string
  color: string
  status: boolean
}

// Type definitions
export interface ProjectImage {
  id: number
  title: string
  description: string
  url: string
  category: string
}

export interface ProcessStage {
  name: string
  duration: string
  description: string
}

export interface SummaryData {
  title: string
  short: string
  detailed: string
}

export interface Challenge {
  challenge: string
  solution: string
}

export interface Metric {
  label: string
  value: string
  icon: Icon
}

export interface ProjectData {
  title: string
  tagline: string
  duration: string
  role: string
  status: string
  quickSummary: {
    problem: SummaryData
    solution: SummaryData
    impact: SummaryData
  }
  processFlow: {
    title: string
    description: string
    blogPostUrl: string
    stages: ProcessStage[]
  }
  projectImages: ProjectImage[]
  problem: string
  solution: string
  targetUsers: string
  techStack: string[]
  architecture: string
  keyFeatures: string[]
  challenges: Challenge[]
  results: {
    metrics: Metric[]
    feedback: string
    learning: string
  }
  links: {
    demo: string
    github: string
    caseStudy: string
  }
}

/**
 * Persian fields for the case-study page UI. Anything omitted here falls back
 * to the English data at render time (see getProjectData). Sections the page
 * does not render (processFlow, projectImages, challenges, results, …) stay
 * English-only for now.
 */
export interface ProjectDataFa {
  tagline: string
  duration: string
  role: string
  status: string
  quickSummary: {
    problem: { title: string; detailed: string }
    solution: { title: string; detailed: string }
    impact: { title: string; detailed: string }
  }
  keyFeatures: string[]
}

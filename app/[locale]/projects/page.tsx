import type { Metadata } from "next";
import ProjectIndex from "@/features/project/main-page";
import { localeAlternates } from "@/lib/metadata";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return localeAlternates("/projects", locale);
}

export default function ProjectPage() {
  return <ProjectIndex />;
}

import type { Metadata } from "next";
import BlogIndex from "@/features/blog/main-page";
import { localeAlternates } from "@/lib/metadata";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return localeAlternates("/blogs", locale);
}

export default function BlogPage() {
  return <BlogIndex />;
}

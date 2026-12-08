import type { Metadata } from "next";
import HomePage from "@/features/home/home";
import { localeAlternates } from "@/lib/metadata";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return localeAlternates("", locale);
}

export default function Home() {
  return (
    <main>
      <HomePage />
    </main>
  );
}

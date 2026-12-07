"use client";

import { useParams } from "next/navigation";
import { useLocale, useTranslations } from "next-intl";
import { usePathname, useRouter } from "@/i18n/navigation";

export function LanguageSwitcher() {
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();
  const params = useParams();
  const t = useTranslations("global");

  const nextLocale = locale === "fa" ? "en" : "fa";

  const switchLocale = () => {
    // @ts-expect-error -- pathname/params typing across route shapes is loose by design
    router.replace({ pathname, params }, { locale: nextLocale });
  };

  return (
    <button
      onClick={switchLocale}
      aria-label={t("languageSwitch")}
      title={t("languageSwitch")}
      className="flex h-8 items-center justify-center px-2 font-mono text-xs text-muted-foreground transition-colors hover:text-primary"
    >
      {locale === "fa" ? "EN" : "فا"}
    </button>
  );
}

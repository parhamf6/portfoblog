"use client";

import { Link, usePathname } from "@/i18n/navigation";
import { useTranslations } from "next-intl";
import { GithubLogoIcon, TelegramLogo } from "@phosphor-icons/react";
import { cn } from "@/lib/utils";
import { ThemeToggle } from "@/components/global/theme-toggle";
import { LanguageSwitcher } from "@/components/global/language-switcher";

export default function Navbar() {
  const pathname = usePathname();
  const t = useTranslations("global.nav");
  const socials = useTranslations("global.socials");

  const navLinks = [
    { key: "projects", href: "/projects" },
    { key: "blog", href: "/blogs" },
  ] as const;

  const isActive = (href: string) => pathname.startsWith(href);

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-border bg-background/70 backdrop-blur-xl">
      <div className="mx-auto flex h-14 max-w-4xl items-center justify-between px-4 sm:px-6">
        {/* Brand */}
        <Link
          href="/"
          aria-label={t("home")}
          className="group flex items-center"
        >
          <img
            src="/logo-transparent.png"
            alt="Parham Forati"
            className="h-8 w-auto transition-transform group-hover:scale-105"
          />
        </Link>

        <nav className="flex items-center gap-0.5 font-mono text-sm">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "flex items-center gap-1 px-3 py-1.5 transition-colors",
                isActive(link.href)
                  ? "text-primary"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              {isActive(link.href) && (
                <span className="text-primary" aria-hidden>
                  ▍
                </span>
              )}
              <span className="opacity-50">./</span>
              {t(link.key)}
            </Link>
          ))}

          <span className="mx-1 hidden h-4 w-px bg-border sm:block" aria-hidden />

          <a
            href="https://github.com/parhamf6"
            target="_blank"
            rel="noopener noreferrer"
            aria-label={socials("github")}
            title={socials("github")}
            className="flex h-8 items-center justify-center px-2 text-muted-foreground transition-colors hover:text-primary"
          >
            <GithubLogoIcon className="h-4 w-4" />
          </a>
          <a
            href="https://t.me/parhamfdev"
            target="_blank"
            rel="noopener noreferrer"
            aria-label={socials("telegram")}
            title={socials("telegram")}
            className="flex h-8 items-center justify-center px-2 text-muted-foreground transition-colors hover:text-primary"
          >
            <TelegramLogo className="h-4 w-4" />
          </a>
          <LanguageSwitcher />
          <ThemeToggle />
        </nav>
      </div>
    </header>
  );
}
"use client";

import { MapPin, Envelope } from "@phosphor-icons/react";
import { useTranslations } from "next-intl";
import { SectionHeading } from "@/features/home/components/section-heading";
import { Reveal } from "@/features/home/components/reveal";

export default function AboutSection() {
  const t = useTranslations("home.about");

  return (
    <section id="about" className="scroll-mt-24 py-24">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <Reveal>
          <SectionHeading cmd={t("cmd")} title={t("title")} />

          <div className="mt-12 grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
            <div className="space-y-4 font-mono text-[15px] leading-relaxed text-muted-foreground">
              <p>{t("p1")}</p>
              <p>{t("p2")}</p>
            </div>

            <dl className="lg:pt-2">
              <div className="grid grid-cols-[100px_1fr] items-baseline gap-4 border-t border-border py-4 font-mono text-sm">
                <dt className="text-muted-foreground">{t("locationLabel")}</dt>
                <dd className="flex items-center gap-2">
                  <MapPin className="h-3.5 w-3.5 text-muted-foreground" />
                  {t("location")}
                </dd>
              </div>
              <div className="grid grid-cols-[100px_1fr] items-baseline gap-4 border-t border-border py-4 font-mono text-sm">
                <dt className="text-muted-foreground">{t("emailLabel")}</dt>
                <dd>
                  <a
                    href="mailto:parhamfdev@proton.me"
                    className="flex items-center gap-2 break-all transition-colors hover:text-primary"
                  >
                    <Envelope className="h-3.5 w-3.5 shrink-0 text-muted-foreground" />
                    parhamfdev@proton.me
                  </a>
                </dd>
              </div>
              <div className="grid grid-cols-[100px_1fr] items-baseline gap-4 border-t border-border py-4 font-mono text-sm">
                <dt className="text-muted-foreground">{t("statusLabel")}</dt>
                <dd className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-primary" aria-hidden />
                  {t("status")}
                </dd>
              </div>
              <div className="grid grid-cols-[100px_1fr] items-baseline gap-4 border-y border-border py-4 font-mono text-sm">
                <dt className="text-muted-foreground">{t("focusLabel")}</dt>
                <dd className="text-muted-foreground">{t("focus")}</dd>
              </div>
            </dl>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

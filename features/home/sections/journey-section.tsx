"use client";

import { useTranslations } from "next-intl";
import { SectionHeading } from "@/features/home/components/section-heading";
import { Reveal } from "@/features/home/components/reveal";

export default function JourneySection() {
  const t = useTranslations("home.journey");

  const education = [
    {
      title: t("education.degree"),
      place: t("education.degreePlace"),
      period: t("education.degreePeriod"),
    },
    {
      title: t("education.skills"),
      place: t("education.skillsPlace"),
      period: t("education.skillsPeriod"),
    },
  ];

  const career = [
    {
      title: t("career.role"),
      place: t("career.rolePlace"),
      period: t("career.rolePeriod"),
    },
  ];

  return (
    <section id="journey" className="scroll-mt-24 py-24">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <Reveal>
          <SectionHeading cmd={t("cmd")} title={t("title")} />

          <div className="mt-12 grid gap-12 md:grid-cols-2">
            {[
              { label: t("educationLabel"), items: education },
              { label: t("careerLabel"), items: career },
            ].map((group) => (
              <div key={group.label}>
                <p className="border-b border-border pb-2 font-mono text-xs uppercase tracking-widest text-muted-foreground">
                  {group.label}
                </p>
                <ul className="divide-y divide-border">
                  {group.items.map((item) => (
                    <li key={item.title} className="py-5">
                      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                        <h3 className="font-display text-lg font-semibold tracking-tight">
                          {item.title}
                        </h3>
                        <span className="font-mono text-xs text-muted-foreground">
                          {item.period}
                        </span>
                      </div>
                      <p className="mt-1 font-mono text-sm text-muted-foreground">{item.place}</p>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

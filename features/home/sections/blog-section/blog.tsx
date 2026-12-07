"use client";

import { useFormatter, useLocale, useTranslations } from "next-intl";
import { ArrowRight } from "@phosphor-icons/react";
import { Link } from "@/i18n/navigation";
import { BlogPosts, getPostDescription, getPostTitle } from "@/lib/data/blogs/blogs-list";
import { SectionHeading } from "@/features/home/components/section-heading";
import { Reveal } from "@/features/home/components/reveal";

export default function BlogSection() {
  const t = useTranslations("home.blog");
  const locale = useLocale();
  const format = useFormatter();

  const posts = [...BlogPosts]
    .sort(
      (a, b) =>
        new Date(b.meta.publishedDate).getTime() - new Date(a.meta.publishedDate).getTime(),
    )
    .slice(0, 2);

  return (
    <section id="blog" className="scroll-mt-24 py-24">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <Reveal>
          <SectionHeading
            cmd={t("cmd")}
            title={t("title")}
            right={
              <Link
                href="/blogs"
                className="inline-flex items-center gap-2 font-pixel text-xl text-muted-foreground transition-colors hover:text-primary"
              >
                {t("allNotes")} <ArrowRight className="rtl-flip h-4 w-4" />
              </Link>
            }
          />

          <div className="mt-12">
            {posts.map((post, index) => (
              <Link
                key={post.id}
                href={`/blogs/${post.slug}`}
                className="group grid grid-cols-[3rem_1fr_auto] items-baseline gap-x-4 border-t border-border py-7 transition-colors hover:bg-muted/40 sm:grid-cols-[3rem_1fr_auto] sm:px-4"
              >
                <span className="flex items-center gap-2 font-mono text-sm tabular-nums text-muted-foreground">
                  <span className="hidden text-primary opacity-0 transition-opacity group-hover:opacity-100 sm:inline">
                    ▍
                  </span>
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div className="min-w-0">
                  <h3 className="font-display text-xl font-semibold tracking-tight transition-all duration-200 group-hover:translate-x-1 group-hover:text-primary rtl:group-hover:-translate-x-1 sm:text-2xl">
                    {getPostTitle(post, locale)}
                  </h3>
                  <p className="mt-1 line-clamp-2 font-mono text-sm text-muted-foreground">
                    {getPostDescription(post, locale)}
                  </p>
                </div>
                <div className="text-end font-mono text-sm text-muted-foreground">
                  <time dateTime={post.meta.publishedDate}>
                    {format.dateTime(new Date(post.meta.publishedDate), {
                      month: "short",
                      day: "numeric",
                      year: "numeric",
                    })}
                  </time>
                  <div className="text-xs opacity-70">
                    {t("minRead", {count: post.meta.readingTime ?? 0})}
                  </div>
                </div>
              </Link>
            ))}
            <div className="border-t border-border" aria-hidden />
          </div>
        </Reveal>
      </div>
    </section>
  );
}

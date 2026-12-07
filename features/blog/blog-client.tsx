"use client";

import { Link } from "@/i18n/navigation";
import { ArrowLeft, ArrowRight } from "@phosphor-icons/react";
import { useFormatter, useLocale, useTranslations } from "next-intl";
import MarkdownRenderer from "@/features/blog/components/mdrender";
import { ShareButtons } from "@/features/blog/components/share-buttons";
import { getPostDescription, getPostTitle } from "@/lib/data/blogs/blogs-list";
import { QuoteShareProvider } from "@/components/quote-share/QuoteShareProvider";

interface BlogPost {
  id: string;
  slug: string;
  title: string;
  description: string;
  titleFa?: string;
  descriptionFa?: string;
  category: string;
  techTags: string[];
  meta: {
    publishedDate: string;
    author: { name: string };
    views?: number;
  };
}

interface BlogPostClientProps {
  post: BlogPost;
  fileContent: string;
  readingTime: number;
  relatedPosts: BlogPost[];
}

export default function BlogPostClient({
  post,
  fileContent,
  readingTime,
  relatedPosts,
}: BlogPostClientProps) {
  const t = useTranslations("blog.post");
  const locale = useLocale();
  const format = useFormatter();

  const title = getPostTitle(post, locale);
  const description = getPostDescription(post, locale);

  return (
    <QuoteShareProvider
      author={post.meta.author.name}
      source="parhamf.com"
      blogTitle={title}
      watermark="parhamf.com"
    >
      <div className="min-h-screen pb-24">
        <div className="mx-auto max-w-3xl px-4 pt-10 sm:px-6">
          {/* Back */}
          <Link
            href="/blogs"
            className="group inline-flex items-center gap-2 font-mono text-sm text-muted-foreground transition-colors hover:text-primary"
          >
            <ArrowLeft className="rtl-flip h-4 w-4 transition-transform group-hover:-translate-x-0.5 rtl:group-hover:translate-x-0.5" />
            {t("allNotes")}
          </Link>

          {/* Header */}
          <header className="mt-10">
            <p className="font-mono text-sm text-muted-foreground">
              <span dir="ltr">
                <span className="text-primary">$</span> cat notes/{post.slug}.md
              </span>
            </p>
            <h1 className="mt-5 font-display text-3xl font-black leading-tight tracking-tight sm:text-5xl">
              {title}
            </h1>
            <p className="mt-5 font-mono text-[15px] leading-relaxed text-muted-foreground">
              {description}
            </p>

            {/* Meta */}
            <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 border-y border-border py-4 font-mono text-xs text-muted-foreground">
              <span className="text-primary">{post.category}</span>
              <span aria-hidden>·</span>
              <time dateTime={post.meta.publishedDate}>
                {format.dateTime(new Date(post.meta.publishedDate), {
                  month: "short",
                  day: "numeric",
                  year: "numeric",
                })}
              </time>
              <span aria-hidden>·</span>
              <span>{t("minRead", { count: readingTime })}</span>
              <span className="ms-auto">
                <ShareButtons title={title} url={`parhamf.com/blogs/${post.slug}`} />
              </span>
            </div>

            {/* Tags */}
            <div className="mt-5 flex flex-wrap gap-2">
              {post.techTags.map((tech) => (
                <span
                  key={tech}
                  className="rounded border border-border px-2.5 py-1 font-mono text-xs text-muted-foreground"
                >
                  {tech}
                </span>
              ))}
            </div>
          </header>

          {/* Article */}
          <article className="mt-12">
            <div className="prose prose-lg max-w-none">
              <MarkdownRenderer content={fileContent} />
            </div>
          </article>

          {/* Footer */}
          <div className="mt-16 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-8 font-mono text-sm">
            <Link
              href="/blogs"
              className="inline-flex items-center gap-2 text-muted-foreground transition-colors hover:text-primary"
            >
              <ArrowLeft className="rtl-flip h-4 w-4" />
              {t("moreNotes")}
            </Link>
            <ShareButtons title={title} url={`parhamf.com/blogs/${post.slug}`} />
          </div>

          {/* Related */}
          {relatedPosts.length > 0 && (
            <section className="mt-20">
              <p className="font-mono text-sm text-muted-foreground">
                <span dir="ltr">
                  <span className="text-primary">$</span> grep -l related notes/
                </span>
              </p>
              <h2 className="mt-4 font-display text-2xl font-semibold tracking-tight">
                {t("keepReading")}
              </h2>
              <div className="mt-8">
                {relatedPosts.map((p, i) => (
                  <Link
                    key={p.id}
                    href={`/blogs/${p.slug}`}
                    className="group grid grid-cols-[3rem_1fr_auto] items-baseline gap-x-4 border-t border-border py-6 transition-colors hover:bg-muted/40 sm:px-4"
                  >
                    <span className="font-mono text-sm tabular-nums text-muted-foreground">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <div className="min-w-0">
                      <h3 className="font-display text-lg font-semibold tracking-tight transition-colors group-hover:text-primary">
                        {getPostTitle(p, locale)}
                      </h3>
                      <p className="mt-1 line-clamp-2 font-mono text-sm text-muted-foreground">
                        {getPostDescription(p, locale)}
                      </p>
                    </div>
                    <ArrowRight className="rtl-flip h-4 w-4 text-muted-foreground transition-transform group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5" />
                  </Link>
                ))}
                <div className="border-t border-border" aria-hidden />
              </div>
            </section>
          )}
        </div>
      </div>
    </QuoteShareProvider>
  );
}
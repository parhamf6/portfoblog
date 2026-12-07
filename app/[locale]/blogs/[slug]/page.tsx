// Server Component - blog/[slug]/page.tsx
import fs from "fs";
import path from "path";
import { notFound } from "next/navigation";
import { Metadata } from "next";
import { BlogPosts, getPostDescription, getPostTitle } from "@/lib/data/blogs/blogs-list";
import { calculateReadingTime } from "@/lib/blog-utils";
import BlogPostClient from "@/features/blog/blog-client";

interface BlogPageProps {
  params: Promise<{ locale: string; slug: string }>;
}

// Generate metadata for the page
export async function generateMetadata({ params }: BlogPageProps): Promise<Metadata> {
  const { locale, slug } = await params;
  const post = BlogPosts.find(post => post.slug === slug);

  if (!post) {
    return {
      title: "Post Not Found",
    };
  }

  const title = getPostTitle(post, locale);
  const description = getPostDescription(post, locale);

  return {
    title,
    description,
    alternates: {
      canonical: `/${locale}/blogs/${slug}`,
      languages: {
        en: `/en/blogs/${slug}`,
        fa: `/fa/blogs/${slug}`,
        "x-default": `/en/blogs/${slug}`,
      },
    },
    openGraph: {
      title,
      description,
      images: [post.coverImage || ''],
      type: 'article',
      publishedTime: post.meta.publishedDate,
      authors: [post.meta.author.name],
      tags: post.techTags,
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [post.coverImage || ''],
    },
  };
}

export default async function BlogPage({ params }: BlogPageProps) {
  const { locale, slug } = await params;

  // Find the post in our data
  const post = BlogPosts.find(post => post.slug === slug);

  // Locale-specific markdown first, English as the fallback
  const contentDir = path.join(process.cwd(), "public", "content", "blogs");
  const localeFilePath = path.join(contentDir, locale, `${slug}.md`);
  const defaultFilePath = path.join(contentDir, `${slug}.md`);

  // If file doesn't exist → 404
  if (!post || (!fs.existsSync(localeFilePath) && !fs.existsSync(defaultFilePath))) {
    notFound();
  }

  // Read file content
  const fileContent = fs.readFileSync(
    fs.existsSync(localeFilePath) ? localeFilePath : defaultFilePath,
    "utf-8",
  );
  
  // Calculate reading time
  const readingTime = calculateReadingTime(fileContent);
  
  // Find related posts (same category or similar tags)
  const relatedPosts = BlogPosts
    .filter(p => p.id !== post.id && (p.category === post.category || 
          p.techTags.some(tag => post.techTags.includes(tag))))
    .slice(0, 3);

  // Pass all data to client component
  return (
    <BlogPostClient 
      post={post}
      fileContent={fileContent}
      readingTime={readingTime}
      relatedPosts={relatedPosts}
    />
  );
}
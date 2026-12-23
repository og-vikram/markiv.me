import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import rehypeSlug from "rehype-slug";
import rehypeAutolinkHeadings from "rehype-autolink-headings";
import rehypePrettyCode from "rehype-pretty-code";
import { IconArrowLeft } from "@tabler/icons-react";
import SiteHeader from "@/components/SiteHeader";
import MobileBottomNav from "@/components/MobileBottomNav";
import MobileFooter from "@/components/MobileFooter";
import { mdxComponents } from "@/components/mdx-components";
import { accentText } from "@/lib/content";
import { getAllPosts, getPostBySlug, getPostSlugs } from "@/lib/posts";

type Props = {
  params: { slug: string };
};

export function generateStaticParams() {
  return getPostSlugs().map((slug) => ({ slug }));
}

export function generateMetadata({ params }: Props): Metadata {
  const post = getPostBySlug(params.slug);

  if (!post) {
    return { title: "Post not found" };
  }

  return {
    title: post.title,
    description: post.description,
  };
}

export default function ArticlePage({ params }: Props) {
  const post = getPostBySlug(params.slug);

  if (!post) {
    notFound();
  }

  const allPosts = getAllPosts();
  const index = allPosts.findIndex((item) => item.slug === post.slug);
  const nextPost = allPosts[(index + 1) % allPosts.length];

  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader mode="links" active="blog" />

      <main className="mx-auto w-full max-w-4xl flex-1 px-gutter-lg pb-section pt-gutter-sm md:pt-gutter-lg">
        <article className="flex max-w-xl flex-col gap-gutter-md md:gap-gutter-lg">
          <div className="reveal-stagger flex flex-col gap-gutter-xs md:gap-gutter-sm">
            <Link
              href="/blog"
              className="inline-flex w-fit items-center gap-1 font-label text-mono-xs font-medium text-light-outline transition-colors duration-state-change hover:text-light-on-surface dark:text-dark-outline dark:hover:text-dark-on-surface md:text-label-md"
            >
              <IconArrowLeft size={16} stroke={1.7} aria-hidden="true" />
              <span>Back to Writing</span>
            </Link>

            <div className="flex items-center justify-between gap-gutter-sm pt-2 md:justify-start">
              <span className="font-mono text-mono-xs tabular-nums text-light-outline dark:text-dark-outline">
                {post.dateLabel} ·{" "}
                <span className="md:hidden">
                  {post.readingTime.replace(" read", "")}
                </span>
                <span className="hidden md:inline">{post.readingTime}</span>
              </span>
              <span
                className="hidden text-light-outline-variant dark:text-dark-outline-variant md:inline"
                aria-hidden="true"
              >
                ·
              </span>
              <span
                className={`font-mono text-mono-xs ${accentText[post.accent]}`}
              >
                {post.category}
              </span>
            </div>

            <h1 className="text-balance font-display text-[32px] font-medium leading-[36px] tracking-[-0.02em] text-light-on-surface dark:text-dark-on-surface md:text-[40px] md:leading-[46px]">
              {post.title}
            </h1>
          </div>

          <div className="mdx-content reveal-stagger flex flex-col gap-gutter-md md:gap-gutter-lg">
            <MDXRemote
              source={post.content}
              components={mdxComponents}
              options={{
                mdxOptions: {
                  remarkPlugins: [remarkGfm],
                  rehypePlugins: [
                    rehypeSlug,
                    [
                      rehypeAutolinkHeadings,
                      {
                        behavior: "wrap",
                        properties: { className: ["heading-anchor"] },
                      },
                    ],
                    [
                      rehypePrettyCode,
                      {
                        theme: {
                          light: "github-light",
                          dark: "github-dark",
                        },
                        keepBackground: false,
                      },
                    ],
                  ],
                },
              }}
            />
          </div>

          <div className="reveal-up flex items-center justify-between gap-gutter-md border-t border-light-outline-variant pt-gutter-md dark:border-dark-outline-variant">
            <Link
              href="/blog"
              className="font-label text-label-md text-light-on-surface underline-offset-4 hover:underline dark:text-dark-on-surface"
            >
              ← All articles
            </Link>
            {nextPost && (
              <Link
                href={`/blog/${nextPost.slug}`}
                className="hidden font-mono text-mono-xs text-light-outline underline-offset-4 transition-colors duration-state-change hover:text-light-on-surface hover:underline dark:text-dark-outline dark:hover:text-dark-on-surface sm:inline"
              >
                Next: {nextPost.title} →
              </Link>
            )}
          </div>
        </article>
      </main>

      <MobileFooter />
      <MobileBottomNav mode="links" active="blog" />
    </div>
  );
}

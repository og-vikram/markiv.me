import type { Metadata } from "next";
import SiteHeader from "@/components/SiteHeader";
import MobileBottomNav from "@/components/MobileBottomNav";
import MobileFooter from "@/components/MobileFooter";
import PostList from "@/components/PostList";
import { getAllPosts } from "@/lib/posts";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Field notes from Vikram Sridhar on things he's building, learning, and reading.",
};

export default function BlogPage() {
  const posts = getAllPosts();

  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader mode="links" active="blog" />

      <main className="mx-auto w-full max-w-4xl flex-1 px-gutter-lg pb-section pt-gutter-sm md:pt-gutter-lg">
        <section className="flex max-w-xl flex-col gap-gutter-lg">
          <div className="reveal-up flex flex-col gap-gutter-sm">
            <h1 className="text-balance font-display text-display-mobile text-light-on-surface dark:text-dark-on-surface md:text-display-lg">
              Writing
            </h1>
            <p className="text-pretty font-body text-body-narrative-mobile text-light-on-surface-variant dark:text-dark-on-surface-variant md:text-body-narrative">
              Field notes on things I&apos;m building, learning, and reading.
            </p>
          </div>
          <PostList items={posts} linkTitles />
        </section>
      </main>

      <MobileFooter />
      <MobileBottomNav mode="links" active="blog" />
    </div>
  );
}

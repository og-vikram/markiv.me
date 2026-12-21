"use client";

import { useState } from "react";
import SiteHeader, { type NavTab } from "./SiteHeader";
import MobileBottomNav from "./MobileBottomNav";
import MobileFooter from "./MobileFooter";
import ProjectList from "./ProjectList";
import PostList from "./PostList";
import type { PostMeta } from "@/lib/content";

const narrative =
  "text-pretty font-body text-body-narrative-mobile text-light-on-surface-variant dark:text-dark-on-surface-variant md:text-body-narrative";

export default function HomeClient({ posts }: { posts: PostMeta[] }) {
  const [activeTab, setActiveTab] = useState<NavTab>("home");

  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader mode="tabs" active={activeTab} onTabChange={setActiveTab} />

      <main className="mx-auto w-full max-w-4xl flex-1 px-gutter-lg pb-section pt-gutter-sm md:pt-gutter-lg">
        {/* Home narrative */}
        <section
          id="panel-home"
          aria-labelledby="intro-heading"
          hidden={activeTab !== "home"}
          className="flex max-w-xl flex-col gap-gutter-md md:gap-gutter-lg"
        >
          <h1
            id="intro-heading"
            className="text-balance font-display text-display-mobile text-light-on-surface dark:text-dark-on-surface md:text-display-lg"
          >
            Hi, I&apos;m Vikram.
          </h1>

          <p className={narrative}>
            I&apos;m a software engineer based in the New York City metro area,
            with a soft spot for clean interfaces and small developer tools.
          </p>

          <p className={narrative}>
            I care about building things that are clear, reliable, and pleasant
            to use — whether that&apos;s a web interface, a machine learning
            experiment, or a small script that saves a few minutes every day. I
            also like tinkering with hardware and software, from custom
            mechanical keyboards to automating small parts of my day.
          </p>

          <p className={narrative}>
            I graduated from Rutgers University with a B.S. in Computer
            Science, and I&apos;m interested in human-computer interaction,
            deep learning, and large language models.
          </p>

          <p className={narrative}>
            At Rudolph Research Analytical, I worked as a software engineering
            intern turning Android tablets into companion devices for
            pharmaceutical instruments — and wrote scripts to clean up 15+
            years of archived documents.
          </p>

          <p className={narrative}>
            I also spent time as website administrator for Alpha Phi Omega,
            keeping the chapter site current and useful for members.
          </p>

          <p className={narrative}>
            This is where I write about what I&apos;m working on.
          </p>
        </section>

        {/* Projects panel */}
        <section
          id="panel-projects"
          aria-label="Projects"
          hidden={activeTab !== "projects"}
          className="flex max-w-xl flex-col gap-gutter-md md:gap-gutter-lg"
        >
          <div className="flex flex-col gap-gutter-xs md:gap-gutter-sm">
            <h1 className="text-balance font-display text-display-mobile text-light-on-surface dark:text-dark-on-surface md:text-display-lg">
              Projects
            </h1>
            <p className={narrative}>
              A few things I&apos;ve built or worked on.
            </p>
          </div>
          <ProjectList />
        </section>

        {/* Writing panel */}
        <section
          id="panel-blog"
          aria-label="Blog"
          hidden={activeTab !== "blog"}
          className="flex max-w-xl flex-col gap-gutter-md md:gap-gutter-lg"
        >
          <div className="flex flex-col gap-gutter-xs md:gap-gutter-sm">
            <h1 className="text-balance font-display text-display-mobile text-light-on-surface dark:text-dark-on-surface md:text-display-lg">
              Writing
            </h1>
            <p className={narrative}>
              Field notes on things I&apos;m building, learning, and reading.
            </p>
          </div>
          <PostList items={posts} linkTitles />
        </section>
      </main>

      <MobileFooter />
      <MobileBottomNav
        mode="tabs"
        active={activeTab}
        onTabChange={setActiveTab}
      />
    </div>
  );
}

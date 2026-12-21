import type { Metadata } from "next";
import SiteHeader from "@/components/SiteHeader";
import MobileBottomNav from "@/components/MobileBottomNav";
import MobileFooter from "@/components/MobileFooter";
import ProjectList from "@/components/ProjectList";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "A few projects and things Vikram Sridhar has built or worked on.",
};

export default function ProjectsPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader mode="links" active="projects" />

      <main className="mx-auto w-full max-w-4xl flex-1 px-gutter-lg pb-section pt-gutter-sm md:pt-gutter-lg">
        <section className="flex max-w-xl flex-col gap-gutter-lg">
          <div className="flex flex-col gap-gutter-sm">
            <h1 className="text-balance font-display text-display-mobile text-light-on-surface dark:text-dark-on-surface md:text-display-lg">
              Projects
            </h1>
            <p className="text-pretty font-body text-body-narrative-mobile text-light-on-surface-variant dark:text-dark-on-surface-variant md:text-body-narrative">
              A few things I&apos;ve built or worked on.
            </p>
          </div>
          <ProjectList />
        </section>
      </main>

      <MobileFooter />
      <MobileBottomNav mode="links" active="projects" />
    </div>
  );
}

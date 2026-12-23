"use client";

import Link from "next/link";
import { Hazeglow } from "hazeglow";
import { bannerHazeConfig } from "@/lib/banner";
import ThemeToggle from "./ThemeToggle";
import SocialLinks from "./SocialLinks";

export type NavTab = "home" | "about" | "blog";

const navItems: { id: NavTab; label: string; href: string }[] = [
  { id: "home", label: "Home", href: "/" },
  { id: "about", label: "About", href: "/about" },
  { id: "blog", label: "Blog", href: "/blog" },
];

export default function SiteHeader({
  mode = "links",
  active = "home",
  onTabChange,
}: {
  mode?: "tabs" | "links";
  active?: NavTab;
  onTabChange?: (tab: NavTab) => void;
}) {
  return (
    <header className="relative w-full">
      <div className="relative h-48 w-full overflow-hidden md:h-64">
        <div aria-hidden="true" className="banner-gradient opacity-95">
          <span className="banner-blob banner-blob-1" />
          <span className="banner-blob banner-blob-2" />
          <span className="banner-blob banner-blob-3" />
          <span className="banner-blob banner-blob-4" />
          <span className="banner-blob banner-blob-5" />
          <div className="banner-grain" />
        </div>
        <Hazeglow
          config={bannerHazeConfig}
          className="banner-haze"
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-light-background dark:to-dark-background"
        />

        <div className="absolute right-gutter-md top-gutter-md z-20 md:hidden">
          <ThemeToggle className="h-9 w-9 bg-light-surface/85 dark:bg-dark-surface-elevated/90" />
        </div>
      </div>

      <div className="relative z-10 -mt-6 mx-auto hidden max-w-4xl flex-wrap items-center justify-between gap-gutter-md px-gutter-lg pb-gutter-lg md:flex">
        <nav aria-label="Primary navigation">
          <ul className="flex items-center gap-gutter-sm">
            {navItems.map((item) => {
              const isActive = active === item.id;
              const className = `inline-block rounded-full px-gutter-md py-gutter-xs font-label text-label-md transition-colors duration-state-change ${
                isActive
                  ? "bg-light-pill-active text-light-on-surface dark:bg-dark-pill-active dark:text-dark-on-surface"
                  : "text-light-on-surface-variant hover:text-light-on-surface dark:text-dark-on-surface-variant dark:hover:text-dark-on-surface"
              }`;

              return (
                <li key={item.id}>
                  {mode === "tabs" ? (
                    <button
                      type="button"
                      aria-current={isActive ? "page" : undefined}
                      onClick={() => onTabChange?.(item.id)}
                      className={className}
                    >
                      <span>{item.label}</span>
                    </button>
                  ) : (
                    <Link
                      href={item.href}
                      aria-current={isActive ? "page" : undefined}
                      className={className}
                    >
                      <span>{item.label}</span>
                    </Link>
                  )}
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-gutter-md text-light-outline dark:text-dark-outline">
          <SocialLinks />
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}

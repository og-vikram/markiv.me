"use client";

import Link from "next/link";
import {
  IconArticle,
  IconAt,
  IconHome,
  IconStack2,
} from "@tabler/icons-react";
import { profile } from "@/lib/content";
import type { NavTab } from "./SiteHeader";

const navItems: { id: NavTab; label: string; href: string }[] = [
  { id: "home", label: "Home", href: "/" },
  { id: "projects", label: "Projects", href: "/projects" },
  { id: "blog", label: "Blog", href: "/blog" },
];

const icons = {
  home: IconHome,
  projects: IconStack2,
  blog: IconArticle,
} as const;

export default function MobileBottomNav({
  mode = "links",
  active = "home",
  onTabChange,
}: {
  mode?: "tabs" | "links";
  active?: NavTab;
  onTabChange?: (tab: NavTab) => void;
}) {
  return (
    <div className="sticky inset-x-0 bottom-gutter-md z-30 flex items-center justify-between gap-gutter-sm px-gutter-lg pb-gutter-md md:hidden">
      <nav
        aria-label="Mobile navigation"
        className="flex items-center gap-1 rounded-full border border-light-outline-variant bg-light-surface-elevated p-1 dark:border-dark-outline-variant dark:bg-dark-surface-elevated"
      >
        {navItems.map((item) => {
          const isActive = active === item.id;
          const Icon = icons[item.id];
          const className = `flex flex-col items-center gap-0.5 rounded-full px-gutter-md py-gutter-xs transition-colors duration-state-change ${
            isActive
              ? "bg-light-pill-active text-light-on-surface dark:bg-dark-pill-active dark:text-dark-on-surface"
              : "text-light-on-surface-variant dark:text-dark-on-surface-variant"
          }`;
          const inner = (
            <>
              <Icon
                size={18}
                stroke={isActive ? 2.1 : 1.7}
                aria-hidden="true"
              />
              <span className="font-label text-label-xs">{item.label}</span>
            </>
          );

          return mode === "tabs" ? (
            <button
              key={item.id}
              type="button"
              aria-current={isActive ? "page" : undefined}
              onClick={() => onTabChange?.(item.id)}
              className={className}
            >
              {inner}
            </button>
          ) : (
            <Link
              key={item.id}
              href={item.href}
              aria-current={isActive ? "page" : undefined}
              className={className}
            >
              {inner}
            </Link>
          );
        })}
      </nav>

      <a
        href={`mailto:${profile.email}`}
        aria-label={`Contact ${profile.name.split(" ")[0]}`}
        className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-light-outline-variant bg-light-surface-elevated text-light-on-surface dark:border-dark-outline-variant dark:bg-dark-surface-elevated dark:text-dark-on-surface"
      >
        <IconAt size={20} stroke={1.7} aria-hidden="true" />
      </a>
    </div>
  );
}

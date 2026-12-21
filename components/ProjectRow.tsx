"use client";

import { useState } from "react";
import { IconChevronDown, IconChevronUp } from "@tabler/icons-react";
import { accentText, type Project } from "@/lib/content";

export default function ProjectRow({ project }: { project: Project }) {
  const [open, setOpen] = useState(false);
  const highlightColor =
    project.accent === "outline"
      ? accentText.outline
      : `${accentText[project.accent]} md:text-light-outline md:dark:text-dark-outline`;

  return (
    <article className="flex flex-col gap-gutter-xs py-gutter-md md:gap-gutter-sm md:py-gutter-lg">
      <div className="flex items-baseline justify-between gap-gutter-md">
        <div className="flex flex-wrap items-center gap-gutter-sm">
          <h2 className="font-body text-title-sm text-light-on-surface dark:text-dark-on-surface">
            {project.title}
          </h2>
          <span
            className={`hidden font-mono text-mono-xs sm:inline ${accentText[project.accent]}`}
          >
            {project.org}
          </span>
        </div>
        <span className="shrink-0 font-mono text-mono-xs tabular-nums text-light-outline dark:text-dark-outline">
          {project.meta}
        </span>
      </div>

      <p className="text-pretty font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
        {project.description}
      </p>

      <div className="flex items-center justify-between gap-gutter-md pt-1">
        <span
          className={`font-mono text-mono-xs tabular-nums ${highlightColor}`}
        >
          {project.highlight}
        </span>
        <button
          type="button"
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
          className="inline-flex shrink-0 items-center gap-0.5 font-label text-mono-xs font-medium text-light-on-surface transition-colors duration-state-change hover:underline md:gap-1 md:text-label-md md:underline-offset-4 dark:text-dark-on-surface"
        >
          <span>Notes</span>
          {open ? (
            <IconChevronUp size={16} stroke={1.7} aria-hidden="true" />
          ) : (
            <IconChevronDown size={16} stroke={1.7} aria-hidden="true" />
          )}
        </button>
      </div>

      {open && (
        <div className="mt-1 flex flex-col gap-gutter-sm rounded border border-light-outline-variant bg-light-surface-elevated p-gutter-sm dark:border-dark-outline-variant dark:bg-dark-surface-elevated md:mt-gutter-xs md:gap-gutter-xs md:p-gutter-md">
          <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
            {project.note}
          </p>
        </div>
      )}
    </article>
  );
}

"use client";

import { useState, type ReactNode } from "react";
import { IconChevronDown, IconChevronUp } from "@tabler/icons-react";

export default function Expandable({
  label,
  children,
  buttonClassName = "font-label text-label-md text-light-on-surface hover:underline underline-offset-4 dark:text-dark-on-surface inline-flex shrink-0 items-center gap-1",
  panelClassName = "mt-gutter-xs flex flex-col gap-gutter-sm rounded border border-light-outline-variant bg-light-surface-elevated p-gutter-md dark:border-dark-outline-variant dark:bg-dark-surface-elevated",
}: {
  label: string;
  children: ReactNode;
  buttonClassName?: string;
  panelClassName?: string;
}) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
        className={buttonClassName}
      >
        <span>{label}</span>
        {open ? (
          <IconChevronUp size={16} stroke={1.7} aria-hidden="true" />
        ) : (
          <IconChevronDown size={16} stroke={1.7} aria-hidden="true" />
        )}
      </button>
      {open && <div className={panelClassName}>{children}</div>}
    </>
  );
}

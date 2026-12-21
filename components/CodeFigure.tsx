"use client";

import {
  Children,
  isValidElement,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { IconCheck, IconCopy } from "@tabler/icons-react";

export default function CodeFigure({ children }: { children?: ReactNode }) {
  const ref = useRef<HTMLElement>(null);
  const [copied, setCopied] = useState(false);
  const items = Children.toArray(children);
  const caption = items.find(
    (item) => isValidElement(item) && item.type === "figcaption"
  );
  const body = items.filter((item) => item !== caption);

  const label =
    caption && isValidElement(caption)
      ? (caption.props as { children?: ReactNode }).children
      : "code";

  const handleCopy = async () => {
    const text = ref.current?.querySelector("pre")?.textContent ?? "";
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      // Clipboard can be unavailable in insecure contexts; ignore quietly.
    }
  };

  return (
    <figure
      ref={ref}
      className="mdx-code overflow-hidden rounded border border-light-outline-variant bg-light-surface-elevated dark:border-dark-outline-variant dark:bg-dark-surface-elevated"
    >
      <div className="flex items-center justify-between border-b border-light-outline-variant px-gutter-md py-gutter-xs dark:border-dark-outline-variant">
        <span className="font-mono text-mono-xs text-light-outline dark:text-dark-outline">
          {label}
        </span>
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center gap-1 font-mono text-mono-xs text-light-on-surface-variant transition-colors duration-state-change hover:text-light-on-surface dark:text-dark-on-surface-variant dark:hover:text-dark-on-surface"
        >
          {copied ? (
            <>
              <IconCheck size={13} stroke={1.8} aria-hidden="true" />
              Copied
            </>
          ) : (
            <>
              <IconCopy size={13} stroke={1.6} aria-hidden="true" />
              Copy
            </>
          )}
        </button>
      </div>
      {body}
    </figure>
  );
}

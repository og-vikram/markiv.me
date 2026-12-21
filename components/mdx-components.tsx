import type { ComponentPropsWithoutRef, ReactNode } from "react";
import Link from "next/link";
import Image from "next/image";
import type { MDXComponents } from "mdx/types";
import CodeFigure from "./CodeFigure";
import Aside from "./Aside";

function MdxLink({
  href = "",
  children,
  className: incomingClassName,
  ...props
}: ComponentPropsWithoutRef<"a">) {
  const isHeadingAnchor = incomingClassName?.includes("heading-anchor");
  const className = isHeadingAnchor
    ? incomingClassName
    : `font-medium text-light-accent-teal underline-offset-4 transition-colors duration-state-change hover:underline dark:text-dark-accent-teal${
        incomingClassName ? ` ${incomingClassName}` : ""
      }`;

  if (href.startsWith("/") || href.startsWith("#")) {
    return (
      <Link href={href} {...props} className={className}>
        {children}
      </Link>
    );
  }

  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer noopener"
      {...props}
      className={className}
    >
      {children}
    </a>
  );
}

function MdxImage({ alt = "", ...props }: ComponentPropsWithoutRef<"img">) {
  return (
    // Markdown images don't carry width/height metadata, so a plain img is
    // used here; MDX posts can use <Image> for next/image optimization.
    // eslint-disable-next-line @next/next/no-img-element
    <img
      alt={alt}
      loading="lazy"
      className="my-2 w-full rounded border border-light-outline-variant dark:border-dark-outline-variant"
      {...props}
    />
  );
}

function Table({ children }: { children?: ReactNode }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full border-collapse text-left font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
        {children}
      </table>
    </div>
  );
}

export const mdxComponents: MDXComponents = {
  h2: ({ children, ...props }: ComponentPropsWithoutRef<"h2">) => (
    <h2
      className="scroll-mt-24 pt-2 font-display text-heading-serif-mobile text-light-on-surface dark:text-dark-on-surface md:text-heading-serif"
      {...props}
    >
      {children}
    </h2>
  ),
  h3: ({ children, ...props }: ComponentPropsWithoutRef<"h3">) => (
    <h3
      className="scroll-mt-24 pt-1 font-display text-[20px] font-medium leading-[26px] tracking-[-0.01em] text-light-on-surface dark:text-dark-on-surface md:text-[22px] md:leading-[28px]"
      {...props}
    >
      {children}
    </h3>
  ),
  p: ({ children, ...props }: ComponentPropsWithoutRef<"p">) => (
    <p
      className="text-pretty font-body text-body-narrative-mobile text-light-on-surface-variant dark:text-dark-on-surface-variant md:text-body-narrative"
      {...props}
    >
      {children}
    </p>
  ),
  a: MdxLink,
  ul: ({ children, ...props }: ComponentPropsWithoutRef<"ul">) => (
    <ul
      className="list-disc space-y-2 pl-5 font-body text-body-narrative-mobile text-light-on-surface-variant dark:text-dark-on-surface-variant md:text-body-narrative"
      {...props}
    >
      {children}
    </ul>
  ),
  ol: ({ children, ...props }: ComponentPropsWithoutRef<"ol">) => (
    <ol
      className="list-decimal space-y-2 pl-5 font-body text-body-narrative-mobile text-light-on-surface-variant dark:text-dark-on-surface-variant md:text-body-narrative"
      {...props}
    >
      {children}
    </ol>
  ),
  li: ({ children, ...props }: ComponentPropsWithoutRef<"li">) => (
    <li className="pl-1" {...props}>
      {children}
    </li>
  ),
  blockquote: ({ children, ...props }: ComponentPropsWithoutRef<"blockquote">) => (
    <blockquote
      className="rounded border border-light-outline-variant border-l-2 border-l-light-accent-teal bg-light-surface-elevated p-gutter-md font-body text-body-md text-light-on-surface-variant dark:border-dark-outline-variant dark:border-l-dark-accent-teal dark:bg-dark-surface-elevated dark:text-dark-on-surface-variant"
      {...props}
    >
      {children}
    </blockquote>
  ),
  strong: ({ children, ...props }: ComponentPropsWithoutRef<"strong">) => (
    <strong
      className="font-semibold text-light-on-surface dark:text-dark-on-surface"
      {...props}
    >
      {children}
    </strong>
  ),
  hr: (props: ComponentPropsWithoutRef<"hr">) => (
    <hr
      className="border-light-outline-variant dark:border-dark-outline-variant"
      {...props}
    />
  ),
  table: Table,
  th: ({ children, ...props }: ComponentPropsWithoutRef<"th">) => (
    <th
      className="border-b border-light-outline-variant px-3 py-2 font-label text-label-md font-semibold text-light-on-surface dark:border-dark-outline-variant dark:text-dark-on-surface"
      {...props}
    >
      {children}
    </th>
  ),
  td: ({ children, ...props }: ComponentPropsWithoutRef<"td">) => (
    <td
      className="border-b border-light-outline-variant px-3 py-2 align-top dark:border-dark-outline-variant"
      {...props}
    >
      {children}
    </td>
  ),
  img: MdxImage,
  Image,
  figure: CodeFigure,
  Aside,
};

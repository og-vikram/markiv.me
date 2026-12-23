import Link from "next/link";
import { accentText, type PostMeta } from "@/lib/content";
import Expandable from "./Expandable";

function PostRow({
  post,
  linkTitle = false,
}: {
  post: PostMeta;
  linkTitle?: boolean;
}) {
  return (
    <article className="flex flex-col gap-gutter-xs py-gutter-lg">
      <div className="flex items-center justify-between gap-gutter-md">
        <span className="font-mono text-mono-xs tabular-nums text-light-outline dark:text-dark-outline">
          {post.dateLabel} ·{" "}
          <span className="md:hidden">{post.readingTime.replace(" read", "")}</span>
          <span className="hidden md:inline">{post.readingTime}</span>
        </span>
        <span className={`font-mono text-mono-xs ${accentText[post.accent]}`}>
          {post.category}
        </span>
      </div>

      <h2 className="font-body text-title-sm text-light-on-surface dark:text-dark-on-surface">
        {linkTitle ? (
          <Link
            href={`/blog/${post.slug}`}
            className="underline-offset-4 hover:underline"
          >
            {post.title}
          </Link>
        ) : (
          post.title
        )}
      </h2>

      <p className="text-pretty font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
        {post.description}
      </p>

      <div className="pt-1">
        <Expandable
          label="Read excerpt"
          panelClassName="mt-gutter-xs flex flex-col gap-gutter-sm rounded border border-light-outline-variant bg-light-surface-elevated p-gutter-md dark:border-dark-outline-variant dark:bg-dark-surface-elevated"
        >
          {post.excerpt.map((paragraph, index) => (
            <p
              key={index}
              className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant"
            >
              {paragraph}
            </p>
          ))}
        </Expandable>
      </div>
    </article>
  );
}

export default function PostList({
  items,
  linkTitles = false,
}: {
  items: PostMeta[];
  linkTitles?: boolean;
}) {
  return (
    <div className="reveal-stagger divide-y divide-light-outline-variant border-t border-light-outline-variant dark:divide-dark-outline-variant dark:border-dark-outline-variant">
      {items.map((post) => (
        <PostRow key={post.slug} post={post} linkTitle={linkTitles} />
      ))}
    </div>
  );
}

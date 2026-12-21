import type { ReactNode } from "react";

export default function Aside({
  lead,
  children,
}: {
  lead?: string;
  children?: ReactNode;
}) {
  return (
    <aside className="rounded border border-light-outline-variant bg-light-surface-elevated p-gutter-md dark:border-dark-outline-variant dark:bg-dark-surface-elevated">
      <div className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
        {lead && (
          <strong className="font-semibold text-light-on-surface dark:text-dark-on-surface">
            {lead}
          </strong>
        )}{" "}
        {children}
      </div>
    </aside>
  );
}

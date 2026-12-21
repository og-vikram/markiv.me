"use client";

import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import { IconMoon, IconSun } from "@tabler/icons-react";

export default function ThemeToggle({
  className = "",
}: {
  className?: string;
}) {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const isDark = mounted && resolvedTheme === "dark";

  return (
    <button
      id="theme-toggle"
      type="button"
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className={`inline-flex h-8 w-8 items-center justify-center rounded-full border border-light-outline-variant bg-light-surface-elevated text-light-on-surface transition-colors duration-state-change hover:opacity-85 dark:border-dark-outline-variant dark:bg-dark-surface-elevated dark:text-dark-on-surface ${className}`}
    >
      {isDark ? (
        <IconSun size={17} stroke={1.7} aria-hidden="true" />
      ) : (
        <IconMoon size={17} stroke={1.7} aria-hidden="true" />
      )}
    </button>
  );
}

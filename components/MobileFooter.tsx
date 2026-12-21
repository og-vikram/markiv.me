import { profile } from "@/lib/content";

export default function MobileFooter() {
  return (
    <footer className="px-gutter-lg pb-gutter-lg pt-gutter-md md:hidden">
      <p className="font-body text-mono-xs text-light-outline dark:text-dark-outline">
        Designed &amp; Built in {profile.footerLocation} — Copyright 2026
      </p>
    </footer>
  );
}

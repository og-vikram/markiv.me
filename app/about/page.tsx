import type { Metadata } from "next";
import SiteHeader from "@/components/SiteHeader";
import MobileBottomNav from "@/components/MobileBottomNav";
import MobileFooter from "@/components/MobileFooter";
import AboutContent from "@/components/AboutContent";

export const metadata: Metadata = {
  title: "About",
  description:
    "About Vikram Sridhar, his interests, projects, and what he's listening to.",
};

export default function AboutPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader mode="links" active="about" />

      <main className="mx-auto w-full max-w-4xl flex-1 px-gutter-lg pb-section pt-gutter-sm md:pt-gutter-lg">
        <AboutContent />
      </main>

      <MobileFooter />
      <MobileBottomNav mode="links" active="about" />
    </div>
  );
}

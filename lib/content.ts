export type Accent = "teal" | "blue" | "plum" | "outline";

export const accentText: Record<Accent, string> = {
  teal: "text-light-accent-teal dark:text-dark-accent-teal",
  blue: "text-light-accent-blue dark:text-dark-accent-blue",
  plum: "text-light-accent-plum dark:text-dark-accent-plum",
  outline: "text-light-outline dark:text-dark-outline",
};

export const profile = {
  name: "Vikram Sridhar",
  role: "Software Engineer",
  location: "New York City Metro",
  email: "hello@markiv.me",
  github: "https://github.com/",
  linkedin: "https://www.linkedin.com/",
  spotify: "https://open.spotify.com/user/mmarkiv7",
  footerLocation: "New York",
};

export type Interest = {
  title: string;
  description: string;
};

export const interests: Interest[] = [
  {
    title: "Human-computer interaction",
    description:
      "How interfaces feel and how people actually use the tools they're given.",
  },
  {
    title: "Deep learning and LLMs",
    description:
      "Reading papers, evaluating language models, and running small experiments to see where they fail.",
  },
  {
    title: "Hardware and mechanical keyboards",
    description:
      "Hand-wiring and programming keyboards, and taking apart other things to see how they work.",
  },
  {
    title: "Small automations",
    description:
      "Writing short scripts that remove repetitive steps and save a few minutes every day.",
  },
  {
    title: "Design and typography",
    description:
      "Books and writing about design, systems thinking, and interfaces.",
  },
];

export type Project = {
  title: string;
  org: string;
  accent: Accent;
  meta: string;
  description: string;
  highlight: string;
  note: string;
};

export const projects: Project[] = [
  {
    title: "markiv.me",
    org: "Personal site",
    accent: "teal",
    meta: "2025 – Present · Next.js",
    description:
      "Personal website and blog built to be fast, accessible, and easy to update, with light and dark themes.",
    highlight: "Next.js · Tailwind CSS",
    note: "A single-page home for Home, Projects, and Writing with a standalone article layout and a theme toggle that remembers your preference.",
  },
  {
    title: "Companion Tablet App",
    org: "Rudolph Research Analytical",
    accent: "blue",
    meta: "2021 · Android · Python",
    description:
      "Turned Android tablets into companion devices for pharmaceutical instruments, and wrote scripts to clean up 15+ years of archived documents.",
    highlight: "Internship project · Data cleanup scripts",
    note: "Built scripts to transform legacy archives into usable formats and created a spreadsheet template with macros to streamline manual data entry.",
  },
  {
    title: "Chapter Website",
    org: "Alpha Phi Omega",
    accent: "plum",
    meta: "2023 – 2024 · Web",
    description:
      "Maintained and updated the chapter website, keeping content current and useful for members and prospective members.",
    highlight: "Website administration · Content updates",
    note: "Managed ongoing updates and new features, helping keep the site consistent and increasing engagement around events.",
  },
  {
    title: "LLM Notes",
    org: "Personal",
    accent: "teal",
    meta: "2025 · Python",
    description:
      "Small experiments and notes on evaluating language model outputs and understanding where they fail.",
    highlight: "Ongoing experiments · Reading notes",
    note: "A collection of small scripts and write-ups from reading papers and trying things out on concrete examples.",
  },
];

export type PostMeta = {
  slug: string;
  title: string;
  description: string;
  date: string;
  dateLabel: string;
  category: string;
  accent: Accent;
  readingTime: string;
  excerpt: string[];
};

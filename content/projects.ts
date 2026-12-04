export type Project = {
  slug: string;
  title: string;
  summary: string;
  role: string;
  dates?: string;
  artwork: { src: string; alt: string; width: number; height: number };
  tone: "mint" | "lavender" | "yellow";
  tags: string[];
  links?: { label: string; url: string }[];
  featured?: boolean;
  caseStudy?: boolean;
};

export const projects: Project[] = [
  {
    slug: "savira",
    title: "SAVIRA",
    summary:
      "A sexual violence case management information system with heatmap visualization and NLP-assisted volunteer evaluation.",
    role: "Frontend developer",
    dates: "Sep 2025 – Jul 2026",
    artwork: {
      src: "/art/savira.svg",
      alt: "Illustrated dashboard with an abstract heatmap",
      width: 640,
      height: 370,
    },
    tone: "mint",
    tags: ["Interface design", "Heatmap visualization"],
    links: [
      { label: "Visit SAVIRA", url: "https://www.saviraphilippines.org/" },
    ],
    featured: true,
    caseStudy: true,
    // TODO: Add verified tools and sanitized screenshots.
  },
  {
    slug: "soul-speak",
    title: "Soul Speak",
    summary:
      "A school project for guided meditation, mood journaling, and scheduling access to professional resources.",
    role: "Lead developer",
    dates: "Mar – Apr 2025",
    artwork: {
      src: "/art/soul-speak.svg",
      alt: "Illustration of a meditation interface and mood journal",
      width: 640,
      height: 370,
    },
    tone: "lavender",
    tags: ["Frontend development", "Mood journaling"],
    caseStudy: true,
    // TODO: Add verified tools, screenshots, and public project links.
  },
  {
    slug: "travelbuddy",
    title: "TravelBuddy",
    summary:
      "A Q-MASS team project for browsing destinations and planning a trip around your dates, interests, and budget.",
    role: "Q-MASS team member",
    artwork: {
      src: "/art/travelbuddy.webp",
      alt: "TravelBuddy homepage with a Palawan coastline and a Start Planning button",
      width: 960,
      height: 540,
    },
    tone: "yellow",
    tags: ["Next.js", "React", "Tailwind CSS"],
    links: [
      { label: "Live demo", url: "https://qmass-travelbuddy.vercel.app/" },
    ],
    caseStudy: true,
    // TODO: Confirm Shane’s individual role and project dates.
  },
  // TODO: Add other projects here when their details are ready.
];

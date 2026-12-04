export type Project = {
  slug: string;
  title: string;
  summary: string;
  role: string;
  dates?: string;
  artwork: { src: string; alt: string; width: number; height: number };
  artworkCaption?: string;
  tone: "mint" | "lavender" | "yellow";
  tags: string[];
  links?: { label: string; url: string }[];
  featured?: boolean;
  caseStudy?: boolean;
};

const role = "Frontend Developer & Project Manager";

export const projects: Project[] = [
  {
    slug: "savira",
    title: "SAVIRA",
    summary:
      "A sexual violence case management system with heatmap visualization and NLP-assisted volunteer evaluation.",
    role,
    dates: "Sep 2025 – Jul 2026",
    artwork: {
      src: "/art/savira-homepage.webp",
      alt: "The public SASHA homepage with its navigation, teal ribbon artwork, and account and volunteer actions",
      width: 1440,
      height: 781,
    },
    artworkCaption: "SAVIRA public homepage",
    tone: "mint",
    tags: ["Next.js", "React", "Bootstrap", "Mapbox GL JS", "Supabase"],
    links: [
      { label: "Visit SAVIRA", url: "https://www.saviraphilippines.org/" },
      {
        label: "GitHub",
        url: "https://github.com/FEU-TECH-AXION/SAVIRA-AXION",
      },
    ],
    featured: true,
    caseStudy: true,
  },
  {
    slug: "travelbuddy",
    title: "TravelBuddy",
    summary:
      "A Q-MASS team project for browsing destinations and planning a trip around your dates, interests, and budget.",
    role,
    artwork: {
      src: "/art/travelbuddy.webp",
      alt: "TravelBuddy homepage with a Palawan coastline and a Start Planning button",
      width: 960,
      height: 540,
    },
    tone: "yellow",
    tags: ["Next.js", "React", "Tailwind CSS", "Supabase Auth"],
    links: [
      { label: "Live demo", url: "https://qmass-travelbuddy.vercel.app/" },
      {
        label: "GitHub",
        url: "https://github.com/FEU-TECH-Q-MASS/QMASS-TravelBuddy",
      },
    ],
    caseStudy: true,
    // TODO: Confirm project dates and the individual frontend scope.
  },
  {
    slug: "soul-speak",
    title: "Soul Speak",
    summary:
      "A school project for guided meditation, mood journaling, and scheduling access to professional resources.",
    role,
    dates: "Mar – Apr 2025",
    artwork: {
      src: "/art/soul-speak.svg",
      alt: "Illustration of a meditation interface and mood journal",
      width: 640,
      height: 370,
    },
    tone: "lavender",
    tags: ["HTML", "CSS", "JavaScript", "Bootstrap 5"],
    links: [
      {
        label: "GitHub",
        url: "https://github.com/FEU-TECH-Advance-Web-Design-Ramirez/AWD-Finals-Drapion",
      },
    ],
    caseStudy: true,
  },
];

export type Project = {
  slug: string;
  title: string;
  summary: string;
  role: string;
  context?: string;
  dates?: string;
  artwork: { src: string; alt: string; width: number; height: number };
  artworkCaption?: string;
  tone: "mint" | "lavender" | "yellow";
  tags: string[];
  links?: { label: string; url: string }[];
  featured?: boolean;
};

const role = "Frontend Developer & Project Manager";

export const projects: Project[] = [
  {
    slug: "savira",
    title: "SAVIRA",
    summary:
      "Designed and built the interface for a sexual violence case management system, including a heatmap of reported cases and NLP-assisted tools for volunteer evaluation and case report management.",
    role,
    context: "Capstone project",
    dates: "Sep 2025 – Jul 2026",
    artwork: {
      src: "/art/savira-homepage.webp",
      alt: "The public SASHA homepage with its navigation, teal ribbon artwork, and account and volunteer actions",
      width: 1440,
      height: 781,
    },
    artworkCaption: "SAVIRA public homepage",
    tone: "mint",
    tags: [
      "Next.js",
      "React",
      "Bootstrap",
      "Mapbox API",
      "Supabase (PostgreSQL, Auth)",
      "Node.js",
      "Express.js",
    ],
    links: [
      { label: "Visit SAVIRA", url: "https://www.saviraphilippines.org/" },
      {
        label: "GitHub",
        url: "https://github.com/FEU-TECH-AXION/SAVIRA-AXION",
      },
    ],
    featured: true,
  },
  {
    slug: "travelbuddy",
    title: "TravelBuddy",
    summary:
      "Built the frontend for a Philippines travel platform where users can discover destinations, plan itineraries with AI assistance, and preview routes on a map.",
    role,
    context: "5-person team project",
    dates: "Nov 2026",
    artwork: {
      src: "/art/travelbuddy.webp",
      alt: "TravelBuddy homepage with a Palawan coastline and a Start Planning button",
      width: 960,
      height: 540,
    },
    tone: "yellow",
    tags: ["Next.js", "React", "Tailwind CSS", "Express.js", "Supabase Auth"],
    links: [
      { label: "Live demo", url: "https://qmass-travelbuddy.vercel.app/" },
      {
        label: "GitHub",
        url: "https://github.com/FEU-TECH-Q-MASS/QMASS-TravelBuddy",
      },
    ],
  },
  {
    slug: "soul-speak",
    title: "Soul Speak",
    summary:
      "Developed responsive pages for a mental wellness website with guided meditation playback, interactive mood journaling, and a mental health resource library.",
    role,
    context: "5-person team project",
    dates: "Mar – Apr 2025",
    artwork: {
      src: "/art/soul-speak-homepage.webp",
      alt: "Soul Speak’s Mental Health Services page showing guided meditation, a mood journal, and a personality test",
      width: 1440,
      height: 4663,
    },
    artworkCaption: "Soul Speak Mental Health Services page",
    tone: "lavender",
    tags: ["HTML", "CSS", "JavaScript", "Bootstrap"],
    links: [
      {
        label: "GitHub",
        url: "https://github.com/FEU-TECH-Advance-Web-Design-Ramirez/AWD-Finals-Drapion",
      },
    ],
  },
];

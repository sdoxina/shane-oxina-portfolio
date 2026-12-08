export type Project = {
  slug: string;
  title: string;
  subtitle: string;
  role: string;
  team: number | null;
  dates: string;
  status: string | null;
  description: string;
  contributions: string[];
  tags: string[];
  demoUrl: string | null;
  githubUrl: string;
  image: string;
  imageAlt: string;
  imagePosition?: "top";
  tone: "mint" | "lavender" | "yellow";
  featured?: boolean;
};

const role = "Web Frontend Developer & Project Manager";

export const projects: Project[] = [
  {
    slug: "savira",
    title: "SAVIRA",
    subtitle: "Sexual Violence Case Management System",
    role,
    team: 3,
    dates: "Sep 2025 – Jul 2026",
    status: "Capstone",
    description:
      "A web and mobile case management system built for Scouts Against Sexual Harassment and Abuse (SASHA), a civil society organization (CSO) dedicated to protecting children, women, youth, and LGBTQIA+ individuals from sexual harassment and abuse. Its six modules cover case management, volunteer applications, project tracking, legal review, heatmap visualization, and reports, with NLP-assisted tools for volunteer evaluation and case report management.",
    contributions: [
      "Designed and built the web interfaces for all six modules.",
      "Planned and assigned tasks, and tracked deadlines through to the capstone defense.",
      "Led QA testing and coordinated bug fixes before turnover.",
    ],
    tags: [
      "Next.js",
      "React",
      "JavaScript",
      "Bootstrap",
      "React Native",
      "Expo",
      "Tailwind CSS (NativeWind)",
      "Node.js",
      "Express.js",
      "REST APIs",
      "Supabase (PostgreSQL, Auth)",
      "Supabase Storage",
      "Mapbox API",
      "Groq API",
      "Firebase Cloud Messaging",
      "Render",
      "Git",
    ],
    demoUrl: "https://savira-axion.vercel.app",
    githubUrl: "https://github.com/FEU-TECH-AXION/SAVIRA-AXION",
    image: "/assets/img/savira-homepage.webp",
    imageAlt:
      "SAVIRA’s public SASHA homepage with a teal ribbon and account and volunteer links",
    tone: "mint",
    featured: true,
  },
  {
    slug: "travelbuddy",
    title: "TravelBuddy",
    subtitle: "AI-Assisted Philippines Trip Planner",
    role,
    team: 5,
    dates: "Nov 2026",
    status: null,
    description:
      "A web platform that helps travelers plan trips in the Philippines through destination discovery, AI-assisted itinerary planning, and map-based route previews. The platform uses demo data for hotels and flights.",
    contributions: [
      "Built the web interface using Next.js (App Router), React, and Tailwind CSS.",
      "Designed responsive layouts for the trip planning flow.",
      "Assigned tasks, monitored progress, and kept the project on schedule.",
      "Led QA testing and coordinated fixes before release.",
    ],
    tags: [
      "Next.js (App Router)",
      "React",
      "Tailwind CSS",
      "Express.js",
      "Supabase Auth",
      "Google Gemini API",
      "Google Routes and Maps Embed APIs",
    ],
    demoUrl: "https://qmass-travelbuddy.vercel.app",
    githubUrl: "https://github.com/FEU-TECH-Q-MASS/QMASS-TravelBuddy",
    image: "/assets/img/travelbuddy.webp",
    imageAlt:
      "TravelBuddy homepage with a Palawan coastline and a Start Planning button",
    tone: "yellow",
  },
  {
    slug: "soul-speak",
    title: "Soul Speak",
    subtitle: "Mental Wellness Resource Website",
    role,
    team: 5,
    dates: "Mar 2025 – Apr 2025",
    status: null, // TODO: Add a status label if there is a confirmed one.
    description:
      "A responsive website that offers guided meditations, a mood journal, and a mental health resource library.",
    contributions: [
      "Built responsive pages for the resource library using HTML, CSS, JavaScript, and Bootstrap.",
      "Organized tasks and timelines, and tracked progress to meet the deadline.",
      "Led QA testing across pages and devices, and fixed layout and functionality issues.",
    ],
    tags: ["HTML", "CSS", "JavaScript", "Bootstrap"],
    demoUrl: null,
    githubUrl:
      "https://github.com/FEU-TECH-Advance-Web-Design-Ramirez/AWD-Finals-Drapion",
    image: "/assets/img/soul-speak-homepage.webp",
    imageAlt:
      "Soul Speak’s Mental Health Services page banner over a photo of a seating area",
    imagePosition: "top", // TODO: Remove this setting when a landscape screenshot is available.
    tone: "lavender",
  },
];

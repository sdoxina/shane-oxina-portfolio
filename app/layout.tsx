import type { Metadata } from "next";
import localFont from "next/font/local";
import { profile } from "@/content/profile";
import { Header, Footer } from "@/components/chrome";
import { siteOrigin } from "./site-url";
import "./globals.css";

const heading = localFont({
  src: "../node_modules/@fontsource-variable/fraunces/files/fraunces-latin-full-normal.woff2",
  variable: "--heading",
  display: "swap",
  weight: "100 900",
});
const body = localFont({
  src: "../node_modules/@fontsource-variable/dm-sans/files/dm-sans-latin-wght-normal.woff2",
  variable: "--body",
  display: "swap",
  weight: "100 1000",
});
const note = localFont({
  src: "../node_modules/@fontsource-variable/caveat/files/caveat-latin-wght-normal.woff2",
  variable: "--note",
  display: "swap",
  weight: "400 700",
});
const title = "Shane Oxina | Frontend & UI/UX Intern Candidate";
const description =
  "I’m Shane D. Oxina, an IT student in the Philippines working on responsive interfaces and open to frontend and UI/UX internships.";
const themeScript =
  'try { const theme = localStorage.getItem("portfolio-theme"); if (theme === "day" || theme === "twilight") document.documentElement.dataset.theme = theme; } catch {}';

export const metadata: Metadata = {
  title: { default: title, template: "%s | Shane D. Oxina" },
  description,
  metadataBase: siteOrigin ? new URL(siteOrigin) : undefined,
  openGraph: {
    title,
    description,
    type: "website",
    images: siteOrigin
      ? [{ url: "/social-card.png", width: 1200, height: 630 }]
      : undefined,
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: siteOrigin ? ["/social-card.png"] : undefined,
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body
        className={`${heading.variable} ${body.variable} ${note.variable}`}
        id="top"
      >
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <span id="opens-new-tab" hidden>
          Opens in a new tab
        </span>
        <Header />
        {children}
        <Footer name={profile.name} />
      </body>
    </html>
  );
}

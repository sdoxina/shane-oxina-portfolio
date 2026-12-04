import Link from "next/link";
import { profile } from "@/content/profile";
import { Navigation } from "./interactions";
import { newTab } from "./links";

export const sections = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "work", label: "Projects" },
  { id: "credentials", label: "Certifications" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
];

export function SocialLinks() {
  return (
    <ul className="socials" aria-label="Social profiles">
      {profile.socials.map(({ title, url }) => (
        <li key={title}>
          <a href={url} {...newTab}>
            <span aria-hidden="true" className="social-icon">
              {title === "GitHub" ? (
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.86c-2.78.6-3.37-1.18-3.37-1.18-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.89 1.53 2.34 1.09 2.91.83.09-.65.35-1.09.64-1.34-2.22-.25-4.56-1.11-4.56-4.95 0-1.09.39-1.99 1.03-2.69-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.03a9.6 9.6 0 0 1 5 0c1.91-1.3 2.75-1.03 2.75-1.03.55 1.38.2 2.4.1 2.65.64.7 1.03 1.6 1.03 2.69 0 3.85-2.34 4.7-4.57 4.95.36.31.68.92.68 1.85v2.75c0 .27.18.58.69.48A10 10 0 0 0 12 2Z" />
                </svg>
              ) : (
                "in"
              )}
            </span>
            {title}
          </a>
        </li>
      ))}
    </ul>
  );
}

export function Header() {
  return (
    <header className="site-header">
      <div className="shell header-inner">
        <Link className="brand" href="/" aria-label={`${profile.name} home`}>
          <span className="brand-mark" aria-hidden="true">
            ✿
          </span>
          Shane Oxina
        </Link>
        <Navigation sections={sections} resume={profile.resume} />
      </div>
    </header>
  );
}

export function Footer({ name }: { name: string }) {
  return (
    <footer className="site-footer">
      <div className="shell footer-inner">
        <span>
          © {new Date().getUTCFullYear()} {name}
        </span>
        <SocialLinks />
        <a href="#top">
          Back to top <span aria-hidden="true">↑</span>
        </a>
      </div>
    </footer>
  );
}

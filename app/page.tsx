import Image from "next/image";
import { profile } from "@/content/profile";
import { projects } from "@/content/projects";
import { skills } from "@/content/skills";
import { certifications } from "@/content/certifications";
import { education } from "@/content/education";
import { experience } from "@/content/experience";
import { currently } from "@/content/currently";
import { HeroArt } from "@/components/interactions";
import { SocialLinks } from "@/components/chrome";
import { newTab } from "@/components/links";
import { ProjectCard, SectionTitle, TagList } from "@/components/portfolio";

const monthYear = new Intl.DateTimeFormat("en-US", {
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

function CredentialDate({ value }: { value: string }) {
  return (
    <time dateTime={value}>
      {monthYear.format(new Date(`${value}-01T00:00:00Z`))}
    </time>
  );
}

export default function Home() {
  const internship = [
    { label: "Term", value: profile.internship.term },
    { label: "Required hours", value: profile.internship.hours },
    { label: "Work setup", value: profile.internship.setup },
  ].filter(({ value }) => value);

  return (
    <main id="main">
      <section className="shell hero" aria-labelledby="hero-heading">
        <div className="hero-copy">
          <div className="hero-status">
            <span className="availability">
              <span aria-hidden="true">✿</span>
              {profile.availability}
            </span>
            <span>{profile.location}</span>
          </div>
          <h1 id="hero-heading">
            {profile.name}
            <span aria-hidden="true" className="name-sparkle">
              ✦
            </span>
          </h1>
          <p className="hero-role">{profile.headline}</p>
          <p className="hero-description">{profile.summary}</p>
          <div className="hero-actions">
            <a className="button primary" href="#work">
              View projects
            </a>
            <a className="button" href={profile.resume} download>
              Download résumé
            </a>
            <a className="button" href="#contact">
              Contact
            </a>
          </div>
          <SocialLinks />
        </div>
        <HeroArt />
      </section>

      <section className="shell section about-layout" aria-labelledby="about">
        <div>
          <SectionTitle id="about">About</SectionTitle>
          <p>{profile.about}</p>
          {profile.funFacts.length > 0 && (
            <ul>
              {profile.funFacts.map((fact) => (
                <li key={fact}>{fact}</li>
              ))}
            </ul>
          )}
        </div>
        {currently.length > 0 && (
          <aside className="currently paper" aria-label="Currently">
            <p className="handwritten">Currently</p>
            <dl>
              {currently.map(({ label, value }) => (
                <div key={label}>
                  <dt>{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
          </aside>
        )}
      </section>

      <section className="shell section" aria-labelledby="skills">
        <SectionTitle id="skills">Skills</SectionTitle>
        <div className="skill-grid">
          {Object.entries(skills).map(([group, tags]) => (
            <article key={group} className="paper skill-card">
              <h3>{group}</h3>
              <TagList tags={tags} />
            </article>
          ))}
        </div>
      </section>

      <section className="shell section" aria-labelledby="work">
        <SectionTitle id="work">Projects</SectionTitle>
        <div className="projects">
          {projects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </section>

      <section className="shell section" aria-labelledby="credentials">
        <SectionTitle id="credentials">Certifications</SectionTitle>
        <div className="credential-grid">
          {certifications.map(
            ({
              title,
              issuer,
              issued,
              expires,
              lifetime,
              credentialId,
              credentialUrl,
            }) => (
              <article className="paper credential-card" key={title}>
                <h3>{title}</h3>
                <p>{issuer}</p>
                <p className="credential-dates">
                  Issued <CredentialDate value={issued} />
                  {expires && (
                    <>
                      {" "}
                      · Expires <CredentialDate value={expires} />
                    </>
                  )}
                  {lifetime && " · Lifetime"}
                </p>
                {credentialId && (
                  <p className="credential-id">
                    Credential ID <span>{credentialId}</span>
                  </p>
                )}
                {credentialUrl && (
                  <a
                    className="text-link credential-link"
                    href={credentialUrl}
                    {...newTab}
                    aria-label={`Verify credential for ${title}`}
                  >
                    Verify credential
                  </a>
                )}
              </article>
            ),
          )}
        </div>
      </section>

      <section className="shell section" aria-labelledby="education">
        <SectionTitle id="education">Education</SectionTitle>
        <div className="background-grid">
          {education.map(({ title, organization, detail, dates }) => (
            <article className="paper background-card" key={title}>
              <h3>{organization}</h3>
              <p>{title}</p>
              {detail && <p>{detail}</p>}
              <p className="timeline-date">{dates}</p>
            </article>
          ))}
        </div>
        <h3 className="subheading experience-heading">Experience</h3>
        <div className="background-grid">
          {experience.map(({ title, organization, detail, dates }) => (
            <article className="paper background-card" key={title}>
              <h4>{title}</h4>
              <p className="timeline-date">{dates}</p>
              {organization && <p>{organization}</p>}
              {detail && <p>{detail}</p>}
            </article>
          ))}
        </div>
      </section>

      <section className="shell section" aria-labelledby="contact">
        <div className="contact-panel paper">
          <div className="contact-main">
            <SectionTitle id="contact">Contact</SectionTitle>
            <p>
              I’m open to frontend development and UI/UX internships. Email me
              to discuss an opportunity or ask about my work.
            </p>
            <ul className="contact-links" aria-label="Contact methods">
              <li>
                <a
                  className="contact-method contact-email"
                  href={`mailto:${profile.email}`}
                >
                  <span>Email</span>
                  <span>{profile.email}</span>
                </a>
              </li>
              {[...profile.socials].reverse().map(({ title, url }) => (
                <li key={title}>
                  <a className="contact-method" href={url} {...newTab}>
                    <span>{title}</span>
                    <span>{url.replace(/^https:\/\/(www\.)?/, "")}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div className="contact-side">
            <Image
              src="/art/contact.svg"
              className="contact-art"
              alt=""
              width={320}
              height={225}
            />
            {internship.length > 0 && (
              <aside className="internship paper">
                <h3>Internship availability</h3>
                <dl>
                  {internship.map(({ label, value }) => (
                    <div key={label}>
                      <dt>{label}</dt>
                      <dd>{value}</dd>
                    </div>
                  ))}
                </dl>
              </aside>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}

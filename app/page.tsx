import Image from "next/image";
import { profile } from "@/content/profile";
import { projects } from "@/content/projects";
import { skills } from "@/content/skills";
import { certifications } from "@/content/certifications";
import { education } from "@/content/education";
import { experience } from "@/content/experience";
import { designDescription, designSamples } from "@/content/design";
import { currently } from "@/content/currently";
import { HeroArt, CopyEmail } from "@/components/interactions";
import { SocialLinks } from "@/components/chrome";
import { ProjectCard, SectionTitle, TagList } from "@/components/portfolio";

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
              View work
            </a>
            <a className="button" href={profile.resume} download>
              Download résumé
            </a>
            <a className="button quiet" href="#contact">
              Say hi
            </a>
          </div>
          <SocialLinks />
        </div>
        <HeroArt />
      </section>

      <section id="work" className="shell section">
        <SectionTitle>Selected work</SectionTitle>
        <div className="projects">
          {projects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </section>

      <section id="design" className="shell section">
        <div className="design-panel paper">
          <div>
            <SectionTitle>Design corner</SectionTitle>
            <p>{designDescription}</p>
          </div>
          {designSamples.length > 0 ? (
            <div className="design-gallery">
              {designSamples.map(({ caption, alt, ...image }) => (
                <figure key={image.src}>
                  <Image {...image} alt={alt} />
                  <figcaption>{caption}</figcaption>
                </figure>
              ))}
            </div>
          ) : (
            <Image
              className="design-art"
              src="/art/design-corner.svg"
              alt=""
              width={350}
              height={180}
            />
          )}
        </div>
      </section>

      <section id="about" className="shell section about-layout">
        <div>
          <SectionTitle>About me</SectionTitle>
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

      <section id="skills" className="shell section">
        <SectionTitle>Skills</SectionTitle>
        <div className="skill-grid">
          {Object.entries(skills).map(([group, tags]) => (
            <article key={group} className="paper skill-card">
              <h3>{group}</h3>
              <TagList tags={tags} />
            </article>
          ))}
        </div>
      </section>

      <section id="credentials" className="shell section">
        <SectionTitle>Credentials & education</SectionTitle>
        <h3 className="subheading">Certifications</h3>
        <div className="credential-grid">
          {certifications.map(({ title, issuer, date, credentialUrl }) => (
            <article className="paper credential-card" key={title}>
              <span aria-hidden="true" className="credential-mark">
                ✧
              </span>
              <h4>{title}</h4>
              <p>{issuer}</p>
              <p>{date}</p>
              {credentialUrl && (
                <a className="text-link" href={credentialUrl}>
                  Verify credential
                </a>
              )}
            </article>
          ))}
        </div>
        <div className="background-grid">
          {[
            { label: "Education", entries: education },
            { label: "Experience", entries: experience },
          ].map(({ label, entries }) => (
            <section className="paper background-card" key={label}>
              <h3>{label}</h3>
              {entries.map(({ title, organization, detail, dates }) => (
                <article key={title}>
                  <h4>{title}</h4>
                  <p className="timeline-date">{dates}</p>
                  {organization && <p>{organization}</p>}
                  {detail && <p>{detail}</p>}
                </article>
              ))}
            </section>
          ))}
        </div>
      </section>

      <section id="contact" className="shell section">
        <div className="contact-panel paper">
          <div className="contact-main">
            <SectionTitle>Let’s get in touch</SectionTitle>
            <p>
              I’m open to frontend and UI/UX internships. I’d love to hear what
              your team is working on.
            </p>
            <a className="contact-email" href={`mailto:${profile.email}`}>
              {profile.email}
            </a>
            <div className="contact-actions">
              <CopyEmail email={profile.email} />
            </div>
            <SocialLinks />
          </div>
          {internship.length > 0 ? (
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
          ) : (
            <Image
              src="/art/contact.svg"
              className="contact-art"
              alt=""
              width={320}
              height={225}
            />
          )}
        </div>
      </section>
    </main>
  );
}

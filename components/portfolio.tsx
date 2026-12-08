import Image from "next/image";
import { type Project } from "@/content/projects";
import { newTab } from "./links";

export function TagList({ tags }: { tags: string[] }) {
  return (
    <ul className="tags">
      {tags.map((tag) => (
        <li key={tag}>{tag}</li>
      ))}
    </ul>
  );
}

export function SectionTitle({
  children,
  id,
}: {
  children: React.ReactNode;
  id?: string;
}) {
  return (
    <h2 className="section-title" id={id} tabIndex={id ? -1 : undefined}>
      {children}
    </h2>
  );
}

function ProjectLinks({ title, demoUrl, githubUrl }: Project) {
  return (
    <div className="project-links">
      {demoUrl && (
        <a
          className="button primary project-action"
          href={demoUrl}
          {...newTab}
          aria-label={`Live demo for ${title}`}
        >
          Live demo
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M7 17 17 7M7 7h10v10" />
          </svg>
        </a>
      )}
      <a
        className="button project-action project-source"
        href={githubUrl}
        {...newTab}
        aria-label={`${title} source code on GitHub`}
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="m8 6-6 6 6 6m8-12 6 6-6 6m-3-14-2 16" />
        </svg>
        GitHub
      </a>
    </div>
  );
}

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article
      className={`project-card tone-${project.tone}${project.featured ? " project-featured" : ""}`}
    >
      <div className="project-art" data-image-position={project.imagePosition}>
        <Image
          src={project.image}
          alt={project.imageAlt}
          fill
          sizes={
            project.featured
              ? "(max-width: 927px) 92vw, (max-width: 1200px) 47vw, 540px"
              : "(max-width: 650px) 92vw, (max-width: 1200px) 46vw, 540px"
          }
        />
      </div>
      <div className="project-copy">
        <div className="project-heading">
          <h3>{project.title}</h3>
          {project.status && (
            <span className="project-status">{project.status}</span>
          )}
        </div>
        <p className="project-subtitle">{project.subtitle}</p>
        <div className="project-meta">
          {project.team !== null && <span>{project.team}-person team </span>}
          {project.team !== null && (
            <span className="project-meta-separator" aria-hidden="true">
              ·{" "}
            </span>
          )}
          <span className="project-dates">{project.dates}</span>
        </div>
        <p>{project.description}</p>
        <div className="project-contribution">
          <p>
            <strong>My role</strong> {project.role}
          </p>
          <ul>
            {project.contributions.map((contribution) => (
              <li key={contribution}>{contribution}</li>
            ))}
          </ul>
        </div>
        <div className="project-tech">
          <TagList tags={project.tags} />
        </div>
        <ProjectLinks {...project} />
      </div>
    </article>
  );
}

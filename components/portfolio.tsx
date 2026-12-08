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

function ProjectLinks({ project }: { project: Project }) {
  if (!project.links?.length) return null;

  return (
    <div className="project-links">
      {project.links.map(({ label, url }) => (
        <a
          key={url}
          className="button project-action"
          href={url}
          {...newTab}
          aria-label={
            label.includes(project.title)
              ? undefined
              : `${label} for ${project.title}`
          }
        >
          {label}
        </a>
      ))}
    </div>
  );
}

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article
      className={`project-card tone-${project.tone}${project.featured ? " project-featured" : ""}`}
    >
      <figure className="project-art">
        <Image
          {...project.artwork}
          alt={project.artwork.alt}
          sizes="(max-width: 650px) 92vw, (max-width: 1150px) 46vw, 550px"
        />
        {project.artworkCaption && (
          <figcaption>{project.artworkCaption}</figcaption>
        )}
      </figure>
      <div className="project-copy">
        <div className="project-meta">
          {project.featured && <span className="featured-label">Featured</span>}
          {project.role}
          {project.context && <span> · {project.context}</span>}
          {project.dates && <span> · {project.dates}</span>}
        </div>
        <h3>{project.title}</h3>
        <p>{project.summary}</p>
        <TagList tags={project.tags} />
        <ProjectLinks project={project} />
      </div>
    </article>
  );
}

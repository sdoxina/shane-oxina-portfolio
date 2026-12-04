import Image from "next/image";
import { type Project } from "@/content/projects";

export function TagList({ tags }: { tags: string[] }) {
  return (
    <ul className="tags">
      {tags.map((tag) => (
        <li key={tag}>{tag}</li>
      ))}
    </ul>
  );
}

export function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="section-title">
      {children}
      <span aria-hidden="true">✧</span>
    </h2>
  );
}

export function ProjectLinks({
  project,
  caseStudy = true,
}: {
  project: Project;
  caseStudy?: boolean;
}) {
  return (
    <div className="project-links">
      {caseStudy && project.caseStudy && (
        <a className="text-link" href={`/work/${project.slug}/`}>
          Read case study <span className="sr-only">for {project.title}</span>
        </a>
      )}
      {project.links?.map(({ label, url }) => (
        <a key={url} className="text-link" href={url}>
          {label}
        </a>
      ))}
    </div>
  );
}

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className={`project-card tone-${project.tone}`}>
      <div className="project-art">
        <Image
          {...project.artwork}
          alt={project.artwork.alt}
          sizes="(max-width: 650px) 92vw, (max-width: 940px) 46vw, 360px"
        />
      </div>
      <div className="project-copy">
        <div className="project-meta">
          {project.featured && <span className="featured-label">Featured</span>}
          {project.role}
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

import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { projects } from "@/content/projects";
import { ProjectLinks, TagList } from "@/components/portfolio";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;

export function generateStaticParams() {
  return projects
    .filter(({ caseStudy }) => caseStudy)
    .map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((entry) => entry.slug === slug);
  return project ? { title: project.title, description: project.summary } : {};
}

export default async function CaseStudy({ params }: Props) {
  const { slug } = await params;
  const project = projects.find((entry) => entry.slug === slug);
  if (!project?.caseStudy) notFound();
  const { default: Study } = await import(`@/content/work/${project.slug}.mdx`);

  return (
    <main
      id="main"
      className={`case-page ${slug === "savira" ? "case-calm" : ""}`}
    >
      <div className="shell case-inner">
        <Link className="text-link" href="/#work">
          ← Projects
        </Link>
        <header>
          <p className="project-meta">
            {project.role}
            {project.dates && ` · ${project.dates}`}
          </p>
          <h1>{project.title}</h1>
          <p className="case-lede">{project.summary}</p>
          <TagList tags={project.tags} />
          {project.links?.length ? (
            <ProjectLinks project={project} caseStudy={false} />
          ) : null}
        </header>
        {slug === "savira" && (
          <aside className="content-note">
            <strong>Content note</strong>
            <p>
              This project addresses sexual violence. The screenshot shows the
              public SASHA homepage.
            </p>
          </aside>
        )}
        <figure className={`case-art tone-${project.tone}`}>
          <Image
            {...project.artwork}
            alt={project.artwork.alt}
            sizes="(max-width: 900px) 92vw, 820px"
          />
          {project.artworkCaption && (
            <figcaption>{project.artworkCaption}</figcaption>
          )}
        </figure>
        <article className="case-prose">
          <Study />
        </article>
      </div>
    </main>
  );
}

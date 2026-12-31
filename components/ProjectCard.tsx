import type { Project } from "@/data/projects";

function CardBody({ project }: { project: Project }) {
  const hasFoot = project.tags?.length || project.role || project.link;
  return (
    <>
      {project.art ? (
        <div className="card-art">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={`${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${project.art}`}
            alt=""
            loading="lazy"
          />
        </div>
      ) : (
        <span className="card-mark" aria-hidden="true">
          {project.title.charAt(0)}
        </span>
      )}
      <p className="card-date">{project.date}</p>
      <h3>{project.title}</h3>
      <p>{project.description}</p>
      {hasFoot ? (
        <div className="card-foot">
          {(project.role || (project.tags && project.tags.length > 0)) && (
            <div className="card-tags">
              {project.role && (
                <span className="tag tag-role">{project.role}</span>
              )}
              {project.tags?.map((tag) => (
                <span className="tag" key={tag}>
                  {tag}
                </span>
              ))}
            </div>
          )}
          {project.link && (
            <span className="card-cta">{project.link.label} ↗</span>
          )}
        </div>
      ) : null}
    </>
  );
}

export default function ProjectCard({ project }: { project: Project }) {
  // One card, one click target: a card with a link is the link.
  if (project.link) {
    return (
      <a
        className="card"
        href={project.link.href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${project.title} — ${project.link.label}`}
      >
        <CardBody project={project} />
      </a>
    );
  }
  return (
    <article className="card">
      <CardBody project={project} />
    </article>
  );
}

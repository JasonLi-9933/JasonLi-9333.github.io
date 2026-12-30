import type { Project } from "@/data/projects";

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <article className={project.art ? "card card-with-art" : "card"}>
      {project.art && (
        <div className="card-art">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={`${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${project.art}`}
            alt=""
            loading="lazy"
          />
        </div>
      )}
      <p className="card-date">{project.date}</p>
      <h3>{project.title}</h3>
      <p>{project.description}</p>
      {project.tags && project.tags.length > 0 && (
        <div className="card-tags">
          {project.tags.map((tag) => (
            <span className="tag" key={tag}>
              {tag}
            </span>
          ))}
        </div>
      )}
      {project.link && (
        <a
          className="card-link"
          href={project.link.href}
          target="_blank"
          rel="noopener noreferrer"
        >
          {project.link.label} ↗
        </a>
      )}
    </article>
  );
}

import type { Metadata } from "next";
import ProjectCard from "@/components/ProjectCard";
import SectionHeading from "@/components/SectionHeading";
import { openSourceProjects, skills } from "@/data/projects";

export const metadata: Metadata = {
  title: "Projects — Jason Li",
  description: "Open-source projects and skills.",
};

export default function ProjectsPage() {
  return (
    <>
      <div className="page-header">
        <h1>Projects</h1>
        <p className="page-kana" lang="ja" aria-hidden="true">
          オープンソース
        </p>
        <p className="lead">
          Open-source work I&apos;ve built or contributed to, and the tools I
          reach for.
        </p>
      </div>

      <section className="section">
        <SectionHeading kana="作品集">Open source</SectionHeading>
        <div className="cards">
          {openSourceProjects.map((project) => (
            <ProjectCard project={project} key={project.title} />
          ))}
        </div>
      </section>

      <section className="section">
        <SectionHeading kana="スキル">Skills</SectionHeading>
        {Object.entries(skills).map(([group, items]) => (
          <div className="skills-group" key={group}>
            <h3>{group}</h3>
            <div className="skills-row">
              {items.map((skill) => (
                <span className="skill" key={skill}>
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </section>
    </>
  );
}

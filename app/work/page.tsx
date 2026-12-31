import type { Metadata } from "next";
import ProjectCard from "@/components/ProjectCard";
import SectionHeading from "@/components/SectionHeading";
import { workProjects } from "@/data/projects";

export const metadata: Metadata = {
  title: "Work — Jason Li",
  description: "Projects shipped professionally.",
};

export default function WorkPage() {
  return (
    <>
      <div className="page-header">
        <h1>Work</h1>
        <p className="page-kana" lang="ja" aria-hidden="true">
          仕事
        </p>
        <p className="lead">
          Projects I&apos;ve participated in professionally — what I built,
          and the impact it had.
        </p>
      </div>

      <section className="section">
        <SectionHeading kana="実績">Shipped</SectionHeading>
        <div className="cards">
          {workProjects.map((project) => (
            <ProjectCard project={project} key={project.title} />
          ))}
        </div>
      </section>
    </>
  );
}

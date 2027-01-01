import { useState } from "react";
import "./Projects.css";
import { projects } from "../../data/projects";
import { ProjectCard } from "../ProjectCard/ProjectCard";

const BATCH_SIZE = 3;

export function Projects() {
  const [numberShown, setNumberShown] = useState(
    Math.min(projects.length, BATCH_SIZE),
  );

  function showMore() {
    setNumberShown(numberShown + BATCH_SIZE);
  }

  const canShowMore =
    projects.length > BATCH_SIZE && numberShown < projects.length;

  return (
    <section className="projects" id="projects">
      <h2 className="projects__title">Projects</h2>
      <ul className="projects__grid">
        {projects.slice(0, numberShown).map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </ul>
      {canShowMore && (
        <button className="projects__more" type="button" onClick={showMore}>
          Show more
        </button>
      )}
    </section>
  );
}

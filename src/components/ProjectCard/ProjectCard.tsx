import "./ProjectCard.css";
import type { Project } from "../../types";
import githubIcon from "../../assets/icons/github.svg";
import externalLinkIcon from "../../assets/icons/external-link.svg";

interface ProjectCardProps {
  project: Project;
}

// A "#" URL is a placeholder, so hide that link until a real URL is added
function hasUrl(url: string) {
  return url !== "" && url !== "#";
}

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <li className="project-card">
      <img
        className="project-card__image"
        src={project.image}
        alt={`Screenshot of ${project.name}`}
      />
      <div className="project-card__body">
        <h3 className="project-card__name">{project.name}</h3>
        {project.description.map((paragraph) => (
          <p key={paragraph} className="project-card__description">
            {paragraph}
          </p>
        ))}
        <div className="project-card__links">
          {hasUrl(project.githubUrl) && (
            <a
              className="project-card__link"
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              <img className="project-card__icon" src={githubIcon} alt="" />
              Code
            </a>
          )}
          {hasUrl(project.liveUrl) && (
            <a
              className="project-card__link"
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              <img
                className="project-card__icon"
                src={externalLinkIcon}
                alt=""
              />
              Live
            </a>
          )}
        </div>
      </div>
    </li>
  );
}

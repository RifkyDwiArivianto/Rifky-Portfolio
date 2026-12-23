import type { Project } from "@/types";
import { ProjectStage } from "./ProjectStage";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className={`project${project.flip ? " flip" : ""}`}>
      <ProjectStage project={project} />
      <div>
        <h3>{project.title}</h3>
        <p className="org">{project.org}</p>
        <p>{project.description}</p>
        <ul className="roles">
          {project.roles.map((role, i) => (
            <li key={`${role}-${i}`}>{role}</li>
          ))}
        </ul>
        <div className="toolrow">
          <span className="lbl">Tools</span>
          <ul className="tags">
            {project.tools.map((tool, i) => (
              <li key={`${tool}-${i}`}>{tool}</li>
            ))}
          </ul>
        </div>
        {(project.demoUrl || project.repoUrl) && (
          <div className="project-links">
            {project.demoUrl && (
              <a className="btn sm primary" href={project.demoUrl} target="_blank" rel="noopener noreferrer">
                Coba demo ↗
              </a>
            )}
            {project.repoUrl && (
              <a className="btn sm ghost" href={project.repoUrl} target="_blank" rel="noopener noreferrer">
                Lihat kode ↗
              </a>
            )}
          </div>
        )}
      </div>
    </article>
  );
}

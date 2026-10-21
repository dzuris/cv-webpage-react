import { useTranslation } from "react-i18next";
import "../styles/Projects.css";
import { projects } from "../data/cv";

function Projects() {
  const { t } = useTranslation();

  return (
    <section id="projects" className="projects">
      <div className="container">
        <h2>{t("projects.title")}</h2>
        <div className="projects-grid">
          {projects.map((project) => (
            <div key={project.key} className="project-card">
              <h3>{t(`projects.${project.key}.name`)}</h3>
              <p>{t(`projects.${project.key}.description`)}</p>
              <div className="technologies">
                {project.technologies.map((tech) => (
                  <span key={tech} className="tech-tag">
                    {tech}
                  </span>
                ))}
              </div>
              {project.link && (
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-link"
                >
                  {t("projects.viewProject")}
                </a>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;

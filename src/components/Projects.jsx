import { useTranslation } from "react-i18next";
import "../styles/Projects.css";

function Projects() {
  const { t } = useTranslation();

  const projects = [
    {
      id: 5,
      name: t("projects.project5.name"),
      description: t("projects.project5.description"),
      technologies: ["DEAP", "TensorFlow", "SHAP", "LIME", "numpy", "pandas"],
    },
    {
      id: 1,
      name: t("projects.project1.name"),
      description: t("projects.project1.description"),
      technologies: [".NET MAUI", "SQL"],
      link: "https://github.com/dzuris/ExchangeApp",
    },
    {
      id: 2,
      name: t("projects.project2.name"),
      description: t("projects.project2.description"),
      technologies: ["HTML/CSS", "Java Script"],
      link: "https://mobilflex.sk",
    },
    {
      id: 3,
      name: t("projects.project3.name"),
      description: t("projects.project3.description"),
      technologies: ["React", "MongoDB", "Java Script"],
      link: "https://learn-new-words.vercel.app",
    },
    {
      id: 4,
      name: t("projects.project4.name"),
      description: t("projects.project4.description"),
      technologies: [
        "Python",
        "Tensorflow",
        "Random Forest",
        "Gradient Boosting Regressor",
      ],
      link: "https://github.com/dzuris/vutfit-bsec",
    },
  ];

  return (
    <section id="projects" className="projects">
      <div className="container">
        <h2>{t("projects.title")}</h2>
        <div className="projects-grid">
          {projects.map((project) => (
            <div key={project.id} className="project-card">
              <h3>{project.name}</h3>
              <p>{project.description}</p>
              <div className="technologies">
                {project.technologies.map((tech, idx) => (
                  <span key={idx} className="tech-tag">
                    {tech}
                  </span>
                ))}
              </div>
              {project.link && (
                <a href={project.link} target="_blank" className="project-link">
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

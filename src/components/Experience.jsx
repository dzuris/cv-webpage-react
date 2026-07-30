import { useTranslation } from "react-i18next";
import "../styles/Experience.css";
import ReactMarkdown from "react-markdown";

function Experience({ compact = false }) {
  const { t } = useTranslation();

  const experiences = [
    // {
    //   id: 1,
    //   position: t("experience.job4.position"),
    //   company: t("experience.job4.company"),
    //   duration: t("experience.job4.duration"),
    //   description: t("experience.job4.description", { returnObjects: true }),
    //   location: t("experience.job4.location"),
    // },
    {
      id: 2,
      position: t("experience.job3.position"),
      company: t("experience.job3.company"),
      duration: t("experience.job3.duration"),
      description: t("experience.job3.description", { returnObjects: true }),
      location: t("experience.job3.location"),
    },
    // {
    //   id: 3,
    //   position: t("experience.job2.position"),
    //   company: t("experience.job2.company"),
    //   duration: t("experience.job2.duration"),
    //   description: t("experience.job2.description", { returnObjects: true }),
    //   location: t("experience.job2.location"),
    // },
    {
      id: 4,
      position: t("experience.job1.position"),
      company: t("experience.job1.company"),
      duration: t("experience.job1.duration"),
      description: t("experience.job1.description", { returnObjects: true }),
      location: t("experience.job1.location"),
    },
  ];

  if (compact) {
    return (
      <div className="experience-compact">
        <h3>{t("experience.title")}</h3>
        <ul className="exp-list">
          {experiences.map((exp) => (
            <li key={exp.id}>
              <span className="exp-position">{exp.position}</span> @{" "}
              <span className="exp-company">{exp.company}</span> —{" "}
              <span className="exp-duration">{exp.duration}</span>
              {"; "}
              <span className="exp-location">{exp.location}</span>
            </li>
          ))}
        </ul>
      </div>
    );
  }

  return (
    <section id="experience" className="experience">
      <div className="container">
        <h2>{t("experience.title")}</h2>
        <div className="experience-list">
          {experiences.map((exp) => (
            <div key={exp.id} className="experience-item">
              <h3>{exp.position}</h3>
              <p className="company">{exp.company}</p>
              <p className="duration">{exp.duration}</p>
              <ul className="description">
                {(Array.isArray(exp.description)
                  ? exp.description
                  : [exp.description]
                ).map((item, i) => (
                  <li key={i}>
                    <ReactMarkdown components={{ p: "span" }}>
                      {item}
                    </ReactMarkdown>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Experience;

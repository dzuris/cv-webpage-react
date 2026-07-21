import { useTranslation } from "react-i18next";
import "../styles/Education.css";

function Education({ compact = false }) {
  const { t } = useTranslation();

  const education = [
    {
      id: 3,
      link: t("education.eduBrnoMasters.link"),
      faculty: t("education.eduBrnoMasters.faculty"),
      school: t("education.eduBrnoMasters.school"),
      location: t("education.eduBrnoMasters.location"),
      duration: t("education.eduBrnoMasters.duration"),
    },
    {
      id: 5,
      link: t("education.eduPalermo.link"),
      faculty: t("education.eduPalermo.faculty"),
      school: t("education.eduPalermo.school"),
      location: t("education.eduPalermo.location"),
      duration: t("education.eduPalermo.duration"),
    },
    {
      id: 4,
      link: t("education.eduNicosia.link"),
      faculty: t("education.eduNicosia.faculty"),
      school: t("education.eduNicosia.school"),
      location: t("education.eduNicosia.location"),
      duration: t("education.eduNicosia.duration"),
    },
    {
      id: 2,
      link: t("education.eduBrnoBachelor.link"),
      faculty: t("education.eduBrnoBachelor.faculty"),
      school: t("education.eduBrnoBachelor.school"),
      location: t("education.eduBrnoBachelor.location"),
      duration: t("education.eduBrnoBachelor.duration"),
    },
    {
      id: 1,
      faculty: t("education.eduHlinska.faculty"),
      school: t("education.eduHlinska.school"),
      location: t("education.eduHlinska.location"),
      duration: t("education.eduHlinska.duration"),
    },
  ];

  if (compact) {
    return (
      <div className="education-compact">
        <h3>{t("education.title")}</h3>
        <ul className="edu-list">
          {education.map((edu) => {
            const content = (
              <>
                <span className="edu-faculty">{edu.faculty}</span> —{" "}
                <span className="edu-school">{edu.school}</span>
                <div>
                  <span className="edu-location">📍 {edu.location}</span>{" | "}
                  <span className="edu-year">📆 ({edu.duration})</span>
                </div>
              </>
            );

            return (
              <li key={edu.id}>
                {edu.link ? (
                  <a
                    href={edu.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="edu-link"
                  >
                    {content}
                  </a>
                ) : (
                  content
                )}
              </li>
            );
          })}
        </ul>
      </div>
    );
  }

  return (
    <section id="education" className="education">
      <div className="container">
        <h2>{t("education.title")}</h2>
        <div className="education-list">
          {education.map((edu) => {
            const Wrapper = edu.link ? "a" : "div";
            return (
              <Wrapper
                key={edu.id}
                className="education-item"
                {...(edu.link && {
                  href: edu.link,
                  target: "_blank",
                  rel: "noopener noreferrer",
                })}
              >
                <h3>{edu.faculty}</h3>
                <p className="school">{edu.school}</p>
                <p className="location">{edu.location}</p>
                <p className="year">{edu.duration}</p>
              </Wrapper>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Education;

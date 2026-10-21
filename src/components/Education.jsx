import { useTranslation } from "react-i18next";
import "../styles/Education.css";
import { educationKeys } from "../data/cv";

function Education() {
  const { t } = useTranslation();

  return (
    <div className="education-compact">
      <h3>{t("education.title")}</h3>
      <ul className="edu-list">
        {educationKeys.map((key) => {
          const link = t(`education.${key}.link`);
          const content = (
            <>
              <span className="edu-faculty">{t(`education.${key}.faculty`)}</span> —{" "}
              <span className="edu-school">{t(`education.${key}.school`)}</span>
              <div>
                <span className="edu-location">📍 {t(`education.${key}.location`)}</span>{" | "}
                <span className="edu-year">📆 ({t(`education.${key}.duration`)})</span>
              </div>
            </>
          );

          return (
            <li key={key}>
              {link ? (
                <a
                  href={link}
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

export default Education;

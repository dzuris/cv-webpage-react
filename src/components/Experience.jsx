import { useTranslation } from "react-i18next";
import "../styles/Experience.css";
import { experienceKeys, getExperienceBullets } from "../data/cv";

// Descriptions only use **bold** markup, so a tiny renderer replaces a full markdown library
function renderBold(text) {
  return text
    .split(/\*\*(.+?)\*\*/g)
    .map((part, i) => (i % 2 ? <strong key={i}>{part}</strong> : part));
}

function Experience() {
  const { t } = useTranslation();

  return (
    <section id="experience" className="experience">
      <div className="container">
        <h2>{t("experience.title")}</h2>
        <div className="experience-list">
          {experienceKeys.map((key) => {
            const bullets = getExperienceBullets(t, key);
            return (
              <div key={key} className="experience-item">
                <h3>{t(`experience.${key}.position`)}</h3>
                <p className="company">
                  {t(`experience.${key}.company`)} · {t(`experience.${key}.location`)}
                </p>
                <p className="duration">{t(`experience.${key}.duration`)}</p>
                {bullets.length > 0 && (
                  <ul className="description">
                    {bullets.map((item, i) => (
                      <li key={i}>{renderBold(item)}</li>
                    ))}
                  </ul>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Experience;

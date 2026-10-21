import { useTranslation } from 'react-i18next'
import '../styles/Skills.css'
import { skillCategories } from '../data/cv'

function Skills() {
  const { t } = useTranslation()

  return (
    <div className="skills-compact">
      <h3>{t('skills.title')}</h3>
      <div className="skills-grid">
        {skillCategories.map((cat) => (
          <div key={cat.key} className="skill-category">
            <h4>{t(`skills.${cat.key}`)}</h4>
            <ul className="skill-chips">
              {cat.skills.map((skill) => (
                <li key={skill}>{skill}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Skills

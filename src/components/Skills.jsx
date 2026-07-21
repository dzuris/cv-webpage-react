import { useTranslation } from 'react-i18next'
import '../styles/Skills.css'

function Skills({ compact = false }) {
  const { t } = useTranslation()

  const skillCategories = [
    {
      id: 1,
      category: t('skills.frontend'),
      skills: ['React', 'Svelte', 'Vue.js', 'JavaScript', 'HTML/CSS', 'Bootstrap']
    },
    {
      id: 2,
      category: t('skills.backend'),
      skills: ['ASP.NET Core', 'Flask', 'Firebase', 'MongoDB', 'SQL']
    },
    {
      id: 3,
      category: t('skills.languages'),
      skills: ['C#', 'C++', 'Python', 'C']
    },
    {
      id: 4,
      category: t('skills.frameworks'),
      skills: ['.NET MAUI', 'Selenium']
    },
    {
      id: 5,
      category: t('skills.tools'),
      skills: ['Git', 'Azure DevOps', 'Azure Portal', 'Tensorflow', 'Pandas', 'NumPy', 'Figma', 'DEAP']
    }
  ]

  if (compact) {
    return (
      <div className="skills-compact">
        <h3>{t('skills.title')}</h3>
        <div className="skills-grid">
          {skillCategories.map((cat) => (
            <div key={cat.id} className="skill-category">
              <h4>{cat.category}</h4>
              <ul className="skill-chips">
                {cat.skills.map((skill, idx) => (
                  <li key={idx}>{skill}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    )
  }

  return (
    <section id="skills" className="skills">
      <div className="container">
        <h2>{t('skills.title')}</h2>
        <div className="skills-grid">
          {skillCategories.map((cat) => (
            <div key={cat.id} className="skill-category">
              <h3>{cat.category}</h3>
              <ul>
                {cat.skills.map((skill, idx) => (
                  <li key={idx}>{skill}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Skills

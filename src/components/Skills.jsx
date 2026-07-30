import { useTranslation } from 'react-i18next'
import '../styles/Skills.css'

function Skills({ compact = false }) {
  const { t } = useTranslation()

  const skillCategories = [
    // {
    //   id: 1,
    //   category: t('skills.frontend'),
    //   skills: ['React', 'JavaScript']
    // },
    // {
    //   id: 2,
    //   category: t('skills.backend'),
    //   skills: ['ASP.NET Core', 'Flask', 'Firebase', 'MongoDB', 'SQL']
    // },
    // {
    //   id: 3,
    //   category: t('skills.languages'),
    //   skills: ['C#', 'Python', 'Kotlin']
    // },
    // {
    //   id: 4,
    //   category: t('skills.frameworks'),
    //   skills: ['.NET MAUI', 'Selenium']
    // },
    {
      id: 6,
      category: t('skills.programming'),
      skills: ['Python, C#', 'JavaScript', 'React', 'Selenium', 'SQL', 'MongoDB']
    },
    {
      id: 7,
      category: t('skills.aiml'),
      skills: ['Tensorflow', 'Pandas', 'NumPy', 'DEAP', 'scikit-learn', 'SHAP', 'LIME']
    },
    {
      id: 5,
      category: t('skills.tools'),
      skills: ['Git', 'Linux', 'Azure', 'CI/CD', 'Docker', 'Figma']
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

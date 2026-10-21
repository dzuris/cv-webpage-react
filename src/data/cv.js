// Single source of truth for CV content shared by the page and the PDF export.
// Texts live in src/i18n/locales/*.json; entries here reference them by key.

export const BIRTH_DATE = '2000-10-07'

// Keys under `education.*` in the locale files, newest first
export const educationKeys = ['eduBrnoMasters', 'eduPalermo', 'eduNicosia', 'eduBrnoBachelor']

// Keys under `experience.*` in the locale files, newest first
export const experienceKeys = ['jobAdastra', 'job3', 'job1']

// Description bullets of an experience entry; may be empty
export function getExperienceBullets(t, key) {
  const description = t(`experience.${key}.description`, { returnObjects: true })
  if (Array.isArray(description)) return description
  return typeof description === 'string' && description !== `experience.${key}.description` ? [description] : []
}

// `key` refers to `projects.<key>` in the locale files
export const projects = [
  {
    key: 'project5',
    technologies: ['DEAP', 'TensorFlow', 'SHAP', 'LIME', 'NumPy', 'pandas']
  },
  {
    key: 'project1',
    technologies: ['.NET MAUI', 'SQL'],
    link: 'https://github.com/dzuris/ExchangeApp'
  },
  {
    key: 'project2',
    technologies: ['HTML/CSS', 'JavaScript'],
    link: 'https://mobilflex.sk'
  },
  {
    key: 'project3',
    technologies: ['React', 'MongoDB', 'JavaScript'],
    link: 'https://learn-new-words.vercel.app'
  },
  {
    key: 'project4',
    technologies: ['Python', 'TensorFlow', 'Random Forest', 'Gradient Boosting Regressor'],
    link: 'https://github.com/dzuris/vutfit-bsec'
  }
]

// `key` refers to `skills.<key>` in the locale files
export const skillCategories = [
  { key: 'programming', skills: ['Python', 'C#', 'JavaScript', 'React', 'Selenium', 'SQL', 'MongoDB'] },
  { key: 'aiml', skills: ['TensorFlow', 'pandas', 'NumPy', 'DEAP', 'scikit-learn', 'SHAP', 'LIME'] },
  { key: 'tools', skills: ['Git', 'Linux', 'Azure', 'CI/CD', 'Docker', 'Figma'] }
]

export const contact = {
  webpage: 'https://dzuris.github.io/cv-webpage-react/',
  email: 'adamdzurilla19@gmail.com',
  linkedin: 'https://linkedin.com/in/adam-dzurilla-0953a5238',
  github: 'https://github.com/dzuris'
}

export function calculateAge(birthDate, today = new Date()) {
  const birth = new Date(birthDate)
  let age = today.getFullYear() - birth.getFullYear()
  const monthDiff = today.getMonth() - birth.getMonth()
  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate())) {
    age--
  }
  return age
}

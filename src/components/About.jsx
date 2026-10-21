import { useTranslation } from 'react-i18next'
import '../styles/About.css'
import Education from './Education'
import Skills from './Skills'
import { BIRTH_DATE, calculateAge } from '../data/cv'
import me from '../assets/images/me.avif'

function About() {
  const { t } = useTranslation()

  const basicInfo = [
    { label: 'about.locationLabel', value: t('basicInfo.location') },
    { label: 'about.emailLabel', value: t('basicInfo.email') },
    { label: 'about.roleLabel', value: t('basicInfo.role') },
    { label: 'about.ageLabel', value: calculateAge(BIRTH_DATE) }
  ]

  const strengths = [
    { label: 'about.strengths.problemSolving', icon: '🧩' },
    { label: 'about.strengths.cleanCode', icon: '✨' },
    { label: 'about.strengths.teamCollaboration', icon: '🤝' },
    { label: 'about.strengths.ownership', icon: '🎯' },
    { label: 'about.strengths.continuousLearning', icon: '📚' }
  ]

  return (
    <section id="about" className="about">
      <div className="container">
        <h2>{t('about.title')}</h2>
        <div className="about-hero card">
          {/* Explicit size prevents layout shift; the source is 192px for 2x screens */}
          <img
            className="avatar"
            src={me}
            alt={t('basicInfo.nameWithDegree')}
            width="96"
            height="96"
            decoding="async"
            fetchPriority="high"
          />
          <div>
            <h3 className="about-name">{t('basicInfo.nameWithDegree')}</h3>
            <p className="about-role">{t('basicInfo.role')}</p>
            <p className="about-tagline">{t('about.tagline')}</p>
          </div>
        </div>

        <div className="about-grid">
          <div className="card">
            <h3>{t('cv.fields.basicInfo')}</h3>
            <dl className="info-list">
              {basicInfo.map((item) => (
                <div key={item.label} className="info-row">
                  <dt>{t(item.label)}</dt>
                  <dd>{item.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="card">
            <h3>{t('about.strengthsTitle')}</h3>
            <div className="badges">
              {strengths.map((s) => (
                <span key={s.label} className="badge">
                  <span className="badge-icon" aria-hidden="true">{s.icon}</span>
                  {t(s.label)}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="about-subsections">
          <div className="card compact"><Education /></div>
          <div className="card compact"><Skills /></div>
        </div>
      </div>
    </section>
  )
}

export default About

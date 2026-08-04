import { useTranslation } from 'react-i18next'
import '../styles/About.css'
import Education from './Education'
import Skills from './Skills'
import me from '../assets/images/me.avif';

function About() {
  const { t } = useTranslation()

  const calculateAge = (birthDate) => {
    const today = new Date();
    const birth = new Date(birthDate);
    let age = today.getFullYear() - birth.getFullYear();
    const monthDiff = today.getMonth() - birth.getMonth();

    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate())) {
      age--;
    }

    return age;
  }

  const basicInfo = [
    { label: 'about.locationLabel', value: 'basicInfo.location' },
    { label: 'about.emailLabel', value: 'basicInfo.email' },
    { label: 'about.roleLabel', value: 'basicInfo.role' },
    { label: 'about.ageLabel', value: calculateAge('2000-10-07') }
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
          {/* <div className="avatar" aria-hidden="true" /> */}
          <img className="avatar" src={me} alt="Image of me" />
          <div>
            <h3 className="about-name">Bc. Adam Dzurilla</h3>
            <p className="about-role">{t('basicInfo.role')}</p>
            <p className="about-tagline">{t('about.tagline')}</p>
          </div>
        </div>

        <div className="about-grid">

            <div className="card">
              <h3>Basic Info</h3>
              <dl className="info-list">
                {basicInfo.map((item) => (
                  <div key={item.label} className="info-row">
                    <dt>{t(`${item.label}`)}</dt>
                    <dd>{t(`${item.value}`)}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="card">
              <h3>Strengths</h3>
              <div className="badges">
                {strengths.map((s) => (
                  <span key={s.label} className="badge">
                    <span className="badge-icon" aria-hidden="true">{s.icon}</span>
                    {t(`${s.label}`)}
                  </span>
                ))}
              </div>
            </div>
        </div>

        <div className="about-subsections">
          <div className="card compact"><Education compact /></div>
          <div className="card compact"><Skills compact /></div>
        </div>
      </div>
    </section>
  )
}

export default About

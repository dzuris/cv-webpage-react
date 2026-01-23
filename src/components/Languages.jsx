import '../styles/Languages.css'
import { useTranslation } from 'react-i18next'
import { languageData, levelToPercent } from '../data/languages'

function Languages() {
  const { t } = useTranslation()

  return (
    <section id="languages" className="languages">
      <div className="container">
        <h2>{t('languages.title')}</h2>
        <p className="languages-subtitle">{t('languages.subtitle')}</p>

        <div className="languages-grid" aria-live="polite">
          {languageData.map((lang) => (
            <article key={lang.id} className="language-card" aria-label={`${lang.label} language card`}>
              <header className="lang-header">
                <span className="lang-flag" aria-hidden="true">{lang.flag}</span>
                <span className="lang-name">{lang.label}</span>
              </header>

              <div className="lang-body">
                <span className="hello-pill" aria-label={`Greeting in ${lang.label}`}>{lang.hello}</span>
                <div className="level-row">
                  <span className="level-badge" aria-label={`Level ${lang.level}`}>Level {lang.level}</span>
                  <div className="level-bar" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={levelToPercent(lang.level)}>
                    <div className="level-fill" style={{ width: `${levelToPercent(lang.level)}%` }} />
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>

        <p className="languages-note">{t('languages.note')}</p>
      </div>
    </section>
  )
}

export default Languages

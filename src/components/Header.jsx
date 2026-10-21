import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import '../styles/Header.css'
import { saveLanguage } from '../i18n/config'

// jsPDF is ~600 KB, so the generator is fetched only when the visitor shows intent to download
const loadPdfGenerator = () => import('../utils/generateCvPdf')

function Header() {
  const { t, i18n } = useTranslation()
  const [generating, setGenerating] = useState(false)

  const changeLanguage = (lng) => {
    i18n.changeLanguage(lng)
    saveLanguage(lng)
  }

  const handleDownload = async () => {
    setGenerating(true)
    try {
      const { generateCvPdf } = await loadPdfGenerator()
      await generateCvPdf(t)
    } finally {
      setGenerating(false)
    }
  }

  return (
    <header className="header">
      <div className="header-content">
        <div className="header-top">
          <div>
            <h1 className="name">{t('basicInfo.shortName')}</h1>
            <p className="title">{t('basicInfo.role')}</p>
          </div>
          <div className="header-actions">
            <div className="language-switcher">
              {['en', 'sk'].map((lng) => (
                <button
                  key={lng}
                  onClick={() => changeLanguage(lng)}
                  className={i18n.language === lng ? 'active' : ''}
                  aria-pressed={i18n.language === lng}
                >
                  {lng.toUpperCase()}
                </button>
              ))}
            </div>
            <button
              className="download-btn"
              onClick={handleDownload}
              onPointerEnter={loadPdfGenerator}
              onFocus={loadPdfGenerator}
              disabled={generating}
              aria-busy={generating}
            >
              {t('cv.download')}
            </button>
          </div>
        </div>
        <nav className="nav">
          <a href="#about">{t('nav.about')}</a>
          <a href="#experience">{t('nav.experience')}</a>
          <a href="#projects">{t('nav.projects')}</a>
          <a href="#contact">{t('nav.contact')}</a>
          <a href="#languages">{t('nav.languages')}</a>
        </nav>
      </div>
    </header>
  )
}

export default Header

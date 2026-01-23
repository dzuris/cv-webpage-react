import { useState, useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import '../styles/Header.css'
import { generateCvPdf } from '../utils/generateCvPdf'

function Header() {
  const { t, i18n } = useTranslation()
  const [currentLang, setCurrentLang] = useState(i18n.language || 'en')

  useEffect(() => {
    const savedLang = localStorage.getItem('language')
    if (savedLang && savedLang !== i18n.language) {
      i18n.changeLanguage(savedLang)
      setCurrentLang(savedLang)
    }
  }, [i18n])

  const changeLanguage = (lng) => {
    i18n.changeLanguage(lng)
    localStorage.setItem('language', lng)
    setCurrentLang(lng)
  }

  const handleDownload = async () => {
    await generateCvPdf(t)
  }

  return (
    <header className="header">
      <div className="header-content">
        <div className="header-top">
          <div>
            <h1 className="name">Adam Dzurilla</h1>
            <p className="title">{t('basicInfo.role')}</p>
          </div>
          <div className="header-actions">
            <div className="language-switcher">
              <button
                onClick={() => changeLanguage('en')}
                className={currentLang === 'en' ? 'active' : ''}
              >
                EN
              </button>
              <button
                onClick={() => changeLanguage('sk')}
                className={currentLang === 'sk' ? 'active' : ''}
              >
                SK
              </button>
            </div>
            <button className="download-btn" onClick={handleDownload}>
              {t('cv.download')}
            </button>
          </div>
        </div>
        <nav className="nav">
          <a href="#about">{t('nav.about')}</a>
          <a href="#projects">{t('nav.projects')}</a>
          <a href="#contact">{t('nav.contact')}</a>
          <a href="#languages">{t('nav.languages')}</a>
        </nav>
      </div>
    </header>
  )
}

export default Header

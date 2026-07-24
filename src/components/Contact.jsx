import { useTranslation } from 'react-i18next'
import '../styles/Contact.css'

function Contact() {
  const { t } = useTranslation()

  return (
    <section id="contact" className="contact">
      <div className="container">
        <h2>{t('contact.title')}</h2>
        <p>{t('contact.description')}</p>
        <div className="contact-links">
          <a href="mailto:adamdzurilla19@gmail.com" className="contact-btn">{t('contact.email')}</a>
          <a href="https://linkedin.com/in/adam-dzurilla-0953a5238" target="_blank" rel="noopener noreferrer" className="contact-btn">{t('contact.linkedin')}</a>
          <a href="https://github.com/dzuris" target="_blank" rel="noopener noreferrer" className="contact-btn">{t('contact.github')}</a>
        </div>
      </div>
    </section>
  )
}

export default Contact

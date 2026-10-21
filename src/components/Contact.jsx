import { useTranslation } from 'react-i18next'
import '../styles/Contact.css'
import { contact } from '../data/cv'

function Contact() {
  const { t } = useTranslation()

  return (
    <section id="contact" className="contact">
      <div className="container">
        <h2>{t('contact.title')}</h2>
        <p>{t('contact.description')}</p>
        <div className="contact-links">
          <a href={`mailto:${contact.email}`} className="contact-btn">{t('contact.email')}</a>
          <a href={contact.linkedin} target="_blank" rel="noopener noreferrer" className="contact-btn">{t('contact.linkedin')}</a>
          <a href={contact.github} target="_blank" rel="noopener noreferrer" className="contact-btn">{t('contact.github')}</a>
        </div>
      </div>
    </section>
  )
}

export default Contact

import { useTranslation } from 'react-i18next'
import './App.css'
import Header from './components/Header'
import About from './components/About'
import Projects from './components/Projects'
import Contact from './components/Contact'
import Languages from './components/Languages'
import Experience from './components/Experience'

export default function App() {
  const { t } = useTranslation()

  return (
    <div className="app">
      <Header />
      <main className="main-content">
        <About />
        <Experience />
        <Projects />
        <Contact />
        <Languages />
      </main>
      <footer className="footer">
        <p>&copy; {new Date().getFullYear()}. {t('footer.copyright')}</p>
      </footer>
    </div>
  )
}

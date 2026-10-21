import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import enTranslations from './locales/en.json'
import skTranslations from './locales/sk.json'

const STORAGE_KEY = 'language'

const resources = {
  en: { translation: enTranslations },
  sk: { translation: skTranslations }
}

// Storage can be unavailable (private mode, blocked site data)
function loadLanguage() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    return saved in resources ? saved : 'en'
  } catch {
    return 'en'
  }
}

export function saveLanguage(lng) {
  try {
    localStorage.setItem(STORAGE_KEY, lng)
  } catch {
    // Non-critical: the choice just won't persist
  }
}

i18n.on('languageChanged', (lng) => {
  document.documentElement.lang = lng
})

// Resolved before the first render, so there is no flash of the default language
i18n.use(initReactI18next).init({
  resources,
  lng: loadLanguage(),
  fallbackLng: 'en',
  interpolation: {
    escapeValue: false
  },
  react: {
    useSuspense: false
  }
})

export default i18n

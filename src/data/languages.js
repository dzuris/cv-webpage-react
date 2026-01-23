export const languageData = [
  { id: 'sk', label: 'Slovensky', flag: '🇸🇰', hello: 'Ahoj', level: 'Native' },
  { id: 'cs', label: 'Česky', flag: '🇨🇿', hello: 'Ahoj', level: 'C1' },
  { id: 'en', label: 'English', flag: '🇬🇧', hello: 'Hello', level: 'B2' },
  { id: 'es', label: 'Español', flag: '🇪🇸', hello: 'Hola', level: 'B1' },
  { id: 'it', label: 'Italiano', flag: '🇮🇹', hello: 'Ciao', level: 'A2' },
  { id: 'ru', label: 'Русский', flag: '🇷🇺', hello: 'Привет', level: 'A1' }
]

export function levelToPercent(level) {
  const map = { A1: 20, A2: 35, B1: 55, B2: 70, C1: 85, C2: 95, Native: 100 }
  return map[level] ?? 60
}

export function getCurrentLocale() {
  const language = typeof document === 'undefined'
    ? 'en'
    : document.documentElement.lang
  return {
    fr: 'fr-FR',
    ar: 'ar',
  }[language] || 'en-GB'
}

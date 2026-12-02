import { Languages, Moon, Sun } from 'lucide-react'
import { Card } from '../../../components/ui'
import { usePreferences, useTranslation } from '../../../context/PreferencesContext'

const languageOptions = [
  { value: 'en', label: 'English', nativeLabel: 'English', description: 'English' },
  { value: 'fr', label: 'Français', nativeLabel: 'Français', description: 'Français' },
  { value: 'ar', label: 'العربية', nativeLabel: 'العربية', description: 'العربية' },
]

function SettingsPage() {
  const { language, theme, setLanguage, setTheme } = usePreferences()
  const t = useTranslation()

  return (
    <div className="mx-auto max-w-4xl space-y-7">
      <header className="space-y-2">
        <p className="text-xs font-bold uppercase tracking-[0.14em] text-emerald-700">
          NEXUS
        </p>
        <h1 className="text-3xl font-bold tracking-tight text-slate-950">
          {t('Settings')}
        </h1>
        <p className="max-w-2xl text-sm leading-6 text-slate-600">
          {t('Your language and appearance preferences apply across all accounts on this device.')}
        </p>
      </header>

      <Card className="overflow-hidden rounded-2xl border-slate-200/80 shadow-sm">
        <fieldset>
          <legend className="sr-only">{t('Language')}</legend>
          <div className="flex items-start gap-4 border-b border-slate-100 pb-5">
            <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
              <Languages aria-hidden="true" className="size-5" />
            </span>
            <div className="min-w-0">
              <h2 className="text-lg font-semibold text-slate-900">{t('Language')}</h2>
              <p className="mt-1 text-sm leading-6 text-slate-500">
                {t('Choose the language used across NEXUS.')}
              </p>
            </div>
          </div>
          <div className="grid gap-3 pt-5 sm:grid-cols-3">
            {languageOptions.map((option) => (
              <label
                key={option.value}
                className={`relative flex min-h-20 cursor-pointer items-center justify-between gap-3 rounded-xl border p-4 transition-colors focus-within:ring-2 focus-within:ring-emerald-600 focus-within:ring-offset-2 ${
                  language === option.value
                    ? 'border-emerald-600 bg-emerald-50/70'
                    : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50'
                }`}
              >
                <span className="min-w-0">
                  <span className="block text-sm font-semibold text-slate-900">
                    {option.nativeLabel}
                  </span>
                  <span className="mt-1 block text-xs text-slate-500">
                    {option.value.toUpperCase()}
                  </span>
                </span>
                <input
                  type="radio"
                  name="language"
                  value={option.value}
                  checked={language === option.value}
                  onChange={() => setLanguage(option.value)}
                  aria-label={option.description}
                  className="size-4 shrink-0 accent-emerald-700"
                />
              </label>
            ))}
          </div>
        </fieldset>
      </Card>

      <Card className="overflow-hidden rounded-2xl border-slate-200/80 shadow-sm">
        <fieldset>
          <legend className="sr-only">{t('Appearance')}</legend>
          <div className="flex items-start gap-4 border-b border-slate-100 pb-5">
            <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
              {theme === 'dark'
                ? <Moon aria-hidden="true" className="size-5" />
                : <Sun aria-hidden="true" className="size-5" />}
            </span>
            <div className="min-w-0">
              <h2 className="text-lg font-semibold text-slate-900">{t('Appearance')}</h2>
              <p className="mt-1 text-sm leading-6 text-slate-500">
                {t('Choose how NEXUS looks on this device.')}
              </p>
            </div>
          </div>
          <div className="grid gap-3 pt-5 sm:grid-cols-2">
            {[
              { value: 'light', label: 'Light', icon: Sun },
              { value: 'dark', label: 'Dark', icon: Moon },
            ].map(({ value, label, icon: Icon }) => (
              <label
                key={value}
                className={`flex min-h-20 cursor-pointer items-center gap-3 rounded-xl border p-4 transition-colors focus-within:ring-2 focus-within:ring-emerald-600 focus-within:ring-offset-2 ${
                  theme === value
                    ? 'border-emerald-600 bg-emerald-50/70'
                    : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50'
                }`}
              >
                <Icon aria-hidden="true" className="size-5 shrink-0 text-emerald-700" />
                <span className="min-w-0 flex-1 text-sm font-semibold text-slate-900">
                  {t(label)}
                </span>
                <input
                  type="radio"
                  name="theme"
                  value={value}
                  checked={theme === value}
                  onChange={() => setTheme(value)}
                  aria-label={t(label)}
                  className="size-4 shrink-0 accent-emerald-700"
                />
              </label>
            ))}
          </div>
        </fieldset>
      </Card>

      <p className="text-center text-xs text-slate-500">
        {t('Settings saved on this device')}
      </p>
    </div>
  )
}

export default SettingsPage

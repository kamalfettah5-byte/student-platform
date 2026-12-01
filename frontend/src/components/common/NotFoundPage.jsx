import { Link } from 'react-router'
import { ROUTES } from '../../constants/routes'
import { useTranslation } from '../../context/PreferencesContext'

function NotFoundPage() {
  const t = useTranslation()
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-slate-50 p-8 text-center">
      <p className="text-6xl font-bold text-slate-200">404</p>
      <h1 className="text-xl font-semibold text-slate-800">{t('Page not found')}</h1>
      <p className="text-sm text-slate-500">
        {t('The page you are looking for does not exist or has been moved.')}
      </p>
      <Link
        to={ROUTES.HOME}
        className="mt-2 inline-flex items-center rounded-lg bg-violet-600 px-4 py-2 text-sm font-medium text-white hover:bg-violet-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500"
      >
        {t('Go home')}
      </Link>
    </div>
  )
}

export default NotFoundPage

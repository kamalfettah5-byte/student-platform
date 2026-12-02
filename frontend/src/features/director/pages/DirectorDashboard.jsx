import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import { Building2, CalendarDays, ChevronRight, ClipboardList, Landmark, Newspaper, UsersRound } from 'lucide-react'
import { Alert, Button, Card, StatCard } from '../../../components/ui'
import { ROUTES } from '../../../constants/routes'
import { useAuth } from '../../../context/AuthContext'
import { useTranslation } from '../../../context/PreferencesContext'
import * as directorService from '../director.service'
import DirectorPageHeader from '../components/DirectorPageHeader'

const MANAGEMENT_LINKS = [
  {
    label: 'User Deletion',
    description: 'Search student, representative, and association accounts and delete eligible users.',
    path: ROUTES.DIRECTOR.STUDENTS,
    icon: UsersRound,
  },
  {
    label: 'Associations',
    description: 'Manage registered associations and their profiles.',
    path: ROUTES.DIRECTOR.ASSOCIATIONS,
    icon: Landmark,
  },
  {
    label: 'Representatives',
    description: 'Assign up to 3 active students per class and manage representatives.',
    path: ROUTES.DIRECTOR.REPRESENTATIVES,
    icon: Building2,
  },
  {
    label: 'Class Issues Management',
    description: 'Review reports, update their status, or remove an issue.',
    path: ROUTES.DIRECTOR.ISSUES,
    icon: ClipboardList,
  },
  {
    label: 'Events',
    description: 'Browse campus events and remove events when needed.',
    path: ROUTES.EVENTS,
    icon: CalendarDays,
  },
]

function DirectorDashboard() {
  const { currentUser } = useAuth()
  const t = useTranslation()
  const [overview, setOverview] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [reload, setReload] = useState(0)

  useEffect(() => {
    let active = true
    async function loadOverview() {
      setLoading(true)
      setError('')
      try {
        const data = await directorService.getOverview(currentUser.id)
        if (active) setOverview(data)
      } catch (loadError) {
        if (active) setError(loadError.message || 'The platform overview could not be loaded.')
      } finally {
        if (active) setLoading(false)
      }
    }

    loadOverview()
    return () => { active = false }
  }, [currentUser.id, reload])

  return (
    <div className="mx-auto max-w-7xl space-y-6">
      <DirectorPageHeader
        title={t('Dashboard')}
        description={t('Welcome, {name}. Review platform activity and open a management area.', { name: currentUser.name })}
      />

      {error && (
        <Alert
          variant="danger"
          title={t('Dashboard unavailable')}
          action={<Button size="sm" variant="outline" onClick={() => setReload((count) => count + 1)}>{t('Try again')}</Button>}
        >
          {t(error)}
        </Alert>
      )}

      {loading ? (
        <Card role="status" className="text-sm text-slate-500">{t('Loading platform overview…')}</Card>
      ) : overview && (
        <section aria-label={t('Platform overview')} className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-5">
          <StatCard
            title={t('Students')}
            value={overview.studentCount}
            description={t('Registered student accounts')}
            icon={<UsersRound aria-hidden="true" className="size-5" />}
          />
          <StatCard
            title={t('Associations')}
            value={overview.associationCount}
            description={t('Registered associations')}
            icon={<Landmark aria-hidden="true" className="size-5" />}
          />
          <StatCard
            title={t('Posts')}
            value={overview.postCount}
            description={t('Across the platform')}
            icon={<Newspaper aria-hidden="true" className="size-5" />}
          />
          <StatCard
            title={t('Pending issues')}
            value={overview.pendingIssueCount}
            description={t('Awaiting review')}
            icon={<ClipboardList aria-hidden="true" className="size-5" />}
          />
          <StatCard
            title={t('Events')}
            value={overview.eventCount}
            description={t('Published and cancelled')}
            icon={<CalendarDays aria-hidden="true" className="size-5" />}
          />
        </section>
      )}

      <section aria-labelledby="management-heading" className="space-y-3">
        <div>
          <h2 id="management-heading" className="text-lg font-bold text-slate-900">{t('Management areas')}</h2>
          <p className="mt-1 text-sm text-slate-500">{t('Choose a workflow to review or manage platform records.')}</p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {MANAGEMENT_LINKS.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className="group block h-full rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500"
            >
              <Card className="director-management-card nexus-surface h-full min-h-36 rounded-2xl shadow-none">
                <div className="flex items-start gap-4">
                  <span className="director-management-icon flex size-11 shrink-0 items-center justify-center rounded-xl">
                    <item.icon aria-hidden="true" className="size-5" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="break-words text-sm font-semibold leading-5 text-slate-900">{t(item.label)}</h3>
                      <ChevronRight aria-hidden="true" className="director-management-arrow mt-0.5 size-4 shrink-0 rtl:rotate-180" />
                    </div>
                    <p className="mt-1.5 break-words text-sm leading-6 text-slate-500">{t(item.description)}</p>
                  </div>
                </div>
              </Card>
            </Link>
          ))}
        </div>
      </section>
    </div>
  )
}

export default DirectorDashboard

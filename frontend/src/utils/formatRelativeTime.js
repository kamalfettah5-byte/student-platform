
import { getCurrentLocale } from './locale'

export function formatRelativeTime(date) {
  if (!date) return ''

  const parsedDate = new Date(date)

  if (Number.isNaN(parsedDate.getTime())) {
    return ''
  }

  const now = new Date()
  const differenceInSeconds = Math.floor(
    (now.getTime() - parsedDate.getTime()) / 1000,
  )

  if (differenceInSeconds < 0) {
    return new Intl.DateTimeFormat(getCurrentLocale(), {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    }).format(parsedDate)
  }

  if (differenceInSeconds < 60) {
    return {
      'fr-FR': 'À l’instant',
      ar: 'الآن',
    }[getCurrentLocale()] || 'Just now'
  }

  const formatter = new Intl.RelativeTimeFormat(getCurrentLocale(), { numeric: 'auto' })
  const differenceInMinutes = Math.floor(
    differenceInSeconds / 60,
  )

  if (differenceInMinutes < 60) {
    return formatter.format(-differenceInMinutes, 'minute')
  }

  const differenceInHours = Math.floor(
    differenceInMinutes / 60,
  )

  if (differenceInHours < 24) {
    return formatter.format(-differenceInHours, 'hour')
  }

  const differenceInDays = Math.floor(
    differenceInHours / 24,
  )

  if (differenceInDays < 7) {
    return formatter.format(-differenceInDays, 'day')
  }

  return formatDateFallback(parsedDate)
}

function formatDateFallback(date) {
  return new Intl.DateTimeFormat(getCurrentLocale(), {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  }).format(date)
}

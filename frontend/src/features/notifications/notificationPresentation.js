function formatActionDate(value, locale) {
  const date = new Date(value)
  return {
    date: new Intl.DateTimeFormat(locale, {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    }).format(date),
    time: new Intl.DateTimeFormat(locale, {
      hour: '2-digit',
      minute: '2-digit',
    }).format(date),
  }
}

function formatEventChange(change, t) {
  const fieldLabels = {
    title: 'Event title',
    date: 'Event date',
    location: 'Event location',
  }
  const fieldChange = /^(title|date|location): '(.*)'$/.exec(change)
  if (fieldChange) {
    return t('Changed {field}: “{value}”.', {
      field: t(fieldLabels[fieldChange[1]]),
      value: fieldChange[2],
    })
  }
  if (change === 'description updated' || change === 'image updated') {
    return t(change === 'description updated' ? 'Description updated' : 'Image updated')
  }
  return t(change)
}

export function formatNotificationMessage(notification, t, locale) {
  const createdItemKeys = {
    POST_CREATED: '{role} {name} created a post: “{title}”.',
    EVENT_CREATED: '{role} {name} created an event: “{title}”.',
    CLASS_ISSUE_CREATED: '{role} {name} created a class issue: “{title}”.',
  }
  const creationKey = createdItemKeys[notification.type]
  if (creationKey) {
    const message = t(creationKey, {
      role: t(notification.creatorRole || 'Student'),
      name: notification.creatorName || '',
      title: notification.itemTitle || '',
    })
    const context = notification.context
    return [
      message,
      context?.className ? t('Class: {name}.', { name: context.className }) : '',
      context?.associationName && notification.itemType !== 'EVENT'
        ? t('Association: {name}.', { name: context.associationName })
        : '',
    ].filter(Boolean).join(' ')
  }

  if (
    notification.type === 'ISSUE_DELETED' ||
    notification.type === 'EVENT_UPDATED' ||
    notification.type === 'EVENT_DELETED'
  ) {
    const { date, time } = formatActionDate(
      notification.actionAt || notification.deletedAt || notification.createdAt,
      locale,
    )
    const values = {
      name: notification.directorName || notification.associationName || '',
      title: notification.itemTitle || '',
      date,
      time,
    }
    if (notification.type === 'ISSUE_DELETED') {
      return t("The Director, {name}, deleted the class issue '{title}' on {date} at {time}.", values)
    }
    if (notification.type === 'EVENT_UPDATED') {
      const message = t("The Association '{name}' updated the event '{title}' on {date} at {time}.", values)
      const changes = (notification.changes || []).map((change) => formatEventChange(change, t))
      return [message, ...changes].join(' ')
    }
    const key = notification.directorName
      ? "The Director, {name}, deleted the event '{title}' on {date} at {time}."
      : "The Association '{name}' deleted the event '{title}' on {date} at {time}."
    return t(key, values)
  }

  return notification.message
}

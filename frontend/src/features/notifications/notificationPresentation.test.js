import { describe, expect, it } from 'vitest'
import { translateText } from '../../context/PreferencesContext'
import { formatNotificationMessage } from './notificationPresentation'

describe('formatNotificationMessage', () => {
  it('localizes creation notices while preserving user and item names', () => {
    const message = formatNotificationMessage({
      type: 'CLASS_ISSUE_CREATED',
      itemType: 'CLASS_ISSUE',
      creatorRole: 'Class Representative',
      creatorName: 'Samira',
      itemTitle: 'Broken lab projector',
      context: { className: 'CS-2' },
    }, (text, replacements) => translateText(text, 'fr', replacements), 'fr-FR')

    expect(message).toContain('a créé un problème de classe')
    expect(message).toContain('Samira')
    expect(message).toContain('Broken lab projector')
    expect(message).toContain('Classe : CS-2.')
  })

  it('localizes event changes without translating user-entered values', () => {
    const message = formatNotificationMessage({
      type: 'EVENT_UPDATED',
      associationName: 'Nexus Robotics',
      itemTitle: 'Build Night',
      actionAt: '2025-03-04T16:30:00.000Z',
      changes: ["location: 'Room 12'"],
    }, (text, replacements) => translateText(text, 'ar', replacements), 'ar')

    expect(message).toContain('حدّثت الجمعية')
    expect(message).toContain('Nexus Robotics')
    expect(message).toContain('Build Night')
    expect(message).toContain('موقع الفعالية')
    expect(message).toContain('Room 12')
    expect(message).not.toContain('updated')
  })
})

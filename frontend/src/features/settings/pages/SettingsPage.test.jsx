import { beforeEach, describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { PreferencesProvider, PREFERENCES_STORAGE_KEY } from '../../../context/PreferencesContext'
import SettingsPage from './SettingsPage'

beforeEach(() => {
  localStorage.clear()
  document.documentElement.lang = 'en'
  document.documentElement.dir = 'ltr'
  document.documentElement.dataset.theme = 'light'
})

function renderSettings() {
  return render(
    <PreferencesProvider>
      <SettingsPage />
    </PreferencesProvider>,
  )
}

describe('SettingsPage', () => {
  it('applies and persists language selection, including Arabic direction', async () => {
    const user = userEvent.setup()
    renderSettings()

    await user.click(screen.getByRole('radio', { name: 'العربية' }))

    expect(document.documentElement.lang).toBe('ar')
    expect(document.documentElement.dir).toBe('rtl')
    expect(JSON.parse(localStorage.getItem(PREFERENCES_STORAGE_KEY))).toEqual({
      language: 'ar',
      theme: 'light',
    })
    expect(screen.getByRole('heading', { name: 'الإعدادات' })).toBeInTheDocument()
  })

  it('applies dark mode immediately and restores saved preferences on mount', async () => {
    const user = userEvent.setup()
    renderSettings()

    await user.click(screen.getByRole('radio', { name: 'Dark' }))
    expect(document.documentElement.dataset.theme).toBe('dark')
    expect(JSON.parse(localStorage.getItem(PREFERENCES_STORAGE_KEY)).theme).toBe('dark')

    localStorage.setItem(PREFERENCES_STORAGE_KEY, JSON.stringify({ language: 'fr', theme: 'dark' }))
    renderSettings()
    expect(document.documentElement.lang).toBe('fr')
    expect(document.documentElement.dir).toBe('ltr')
    expect(document.documentElement.dataset.theme).toBe('dark')
  })
})

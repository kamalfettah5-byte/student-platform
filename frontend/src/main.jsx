
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import AppProviders from './app/providers'
import { applyPreferences, readPreferences } from './context/PreferencesContext'
import './styles/index.css'

applyPreferences(readPreferences())

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AppProviders />
  </StrictMode>,
)

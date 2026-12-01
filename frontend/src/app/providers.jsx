
import { RouterProvider } from 'react-router'
import router from './router'
import { AuthProvider } from '../context/AuthContext'
import { UIProvider } from '../context/UIContext'
import { PreferencesProvider } from '../context/PreferencesContext'

function AppProviders() {
  return (
    <AuthProvider>
      <UIProvider>
        <PreferencesProvider>
          <RouterProvider router={router} />
        </PreferencesProvider>
      </UIProvider>
    </AuthProvider>
  )
}

export default AppProviders

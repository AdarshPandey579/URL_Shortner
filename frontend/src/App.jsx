import { useState } from 'react'
import HomePage from './pages/HomePage'
import LoginForm from './components/LoginForm'
import RegistrationForm from './components/RegistrationForm'

const App = () => {
  const [authView, setAuthView] = useState(null)
  const [isAuthenticated, setIsAuthenticated] = useState(false)

  if (authView === 'login') {
    return (
      <LoginForm
        onBack={() => setAuthView(null)}
        onSwitch={() => setAuthView('register')}
        onLoginSuccess={() => {
          setIsAuthenticated(true)
          setAuthView(null)
        }}
      />
    )
  }

  if (authView === 'register') {
    return (
      <RegistrationForm
        onBack={() => setAuthView(null)}
        onSwitch={() => setAuthView('login')}
      />
    )
  }

  return (
    <HomePage
      isAuthenticated={isAuthenticated}
      onLogin={() => setAuthView('login')}
    />
  )
}

export default App

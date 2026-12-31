import { useState } from 'react'
import HomePage from './pages/HomePage'
import LoginForm from './components/LoginForm'
import RegistrationForm from './components/RegistrationForm'
import { useAuth } from './context/AuthContext.jsx'

const App = () => {
  const [authView, setAuthView] = useState(null) // open login or registration form.
  const { loading } = useAuth()

  if (loading) {
    return <div>Checking authentication...</div>
  }

  if (authView === 'login') {
    return (
      <LoginForm
        onBack={() => setAuthView(null)}
        onSwitch={() => setAuthView('register')}
        onLoginSuccess={() => setAuthView(null)}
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
      onLogin={() => setAuthView('login')}
    />
  )
}

export default App
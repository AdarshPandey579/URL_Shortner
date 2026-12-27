import { useState, useEffect } from 'react'
import HomePage from './pages/HomePage'
import LoginForm from './components/LoginForm'
import RegistrationForm from './components/RegistrationForm'
import { apiCheckAuth } from './api/auth.api.js'

const App = () => {
  const [user, setUser] = useState(null); // user name
  const [authView, setAuthView] = useState(null) // open login or registration form.
  const [isAuthenticated, setIsAuthenticated] = useState(false) // set profile photo after login.
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const verifyAuth = async () => {
      try {
        const data = await apiCheckAuth();
        setIsAuthenticated(true);
        setUser(data.user);
      } catch (error) {
        if (error.response?.status === 401) {
          setIsAuthenticated(false);
          setUser(null);
        } else {
          console.error("Auth verification failed:", error);
          setIsAuthenticated(false);
          setUser(null);
        }

      } finally {
        setLoading(false);
      }
    };

    verifyAuth();

  }, []);

  if (loading) {
    return <div>Checking authentication...</div>
  }

  if (authView === 'login') {
    return (
      <LoginForm
        onBack={() => setAuthView(null)}
        onSwitch={() => setAuthView('register')}
        onLoginSuccess={async () => {
          const data = await apiCheckAuth();
          setIsAuthenticated(true);
          setUser(data.user);
          setAuthView(null);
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
      user={user}
      onLogin={() => setAuthView('login')}
      onLogout={() => {
        setIsAuthenticated(false);
        setUser(null);
      }}
    />
  )
}

export default App
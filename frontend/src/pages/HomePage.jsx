import { useState } from 'react'
import UrlForm from '../components/UrlForm'
import { apiLogoutUser } from '../api/logout.api.js'

const HomePage = ({ isAuthenticated, user, onLogin, onLogout }) => {
  const [loading, setLoading] = useState(false)
  const handleLogout = async () => {
    setLoading(true)
    try {
      await apiLogoutUser();
      onLogout();
    } catch (error) {
      console.error("Logout failed:", error);
    } finally {
      setLoading(false)
    }
  }
  return (
    <div>
      <main className="page-shell">
        <header className="topbar">
          <a className="brand" href="/" aria-label="Snip home">
            <span className="brand-mark" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none">
                <path d="M9.5 14.5 14.5 9.5M7.25 16.75l-1 1a4.24 4.24 0 0 1-6-6l4-4a4.24 4.24 0 0 1 6 0M16.75 7.25l1-1a4.24 4.24 0 0 1 6 6l-4 4a4.24 4.24 0 0 1-6 0" transform="translate(1 1) scale(.92)" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </span>
            <span>snip<span className="brand-period">.</span></span>
          </a>
          {isAuthenticated ? (
            <div>
              <strong> {user?.name} </strong>
              <button className="topbar-login" type="button" onClick={handleLogout} disabled={loading}> {loading ? 'Loging out...' : 'Logout'} </button>
            </div>
          ) : (
            <button className="topbar-login" type="button" onClick={onLogin}> Sign in </button>
          )}
        </header>

        <section className="hero" aria-labelledby="page-title">
          <div className="eyebrow"><span /> FREE URL SHORTENER</div>
          <h1 id="page-title">Short links.<br /><span>Big possibilities.</span></h1>
          <p className="intro">Make your long links short, tidy, and ready to share.</p>

          <UrlForm />

          <div className="trust-note">
            <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
              <path d="M10 2.5 3.75 5v4.17c0 3.45 2.67 6.67 6.25 8.33 3.58-1.66 6.25-4.88 6.25-8.33V5L10 2.5Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
              <path d="m7.5 10 1.67 1.67L12.92 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            Your links are ready to share in seconds
          </div>
        </section>

        <footer>Shorten the link. Keep the destination.</footer>
      </main>
    </div>
  )
}

export default HomePage

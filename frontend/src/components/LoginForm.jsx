import { useState } from 'react'
import { apiLoginUser } from '../api/login.api.js'

const LoginForm = ({ onBack, onSwitch, onLoginSuccess }) => {
    const [form, setForm] = useState({ email: '', password: '' })
    const [showPassword, setShowPassword] = useState(false)
    const [message, setMessage] = useState('')
    const [loading, setLoading] = useState(false)

    const updateField = (event) => {
        setForm((current) => ({ ...current, [event.target.name]: event.target.value }))
    }

    const handleSubmit = async (event) => {
        event.preventDefault()
        setMessage('')
        setLoading(true)
        try {
            const data = await apiLoginUser(form);
            setMessage(data.message || 'Welcome back!')
            onLoginSuccess()
        } catch (error) {
            setMessage(error.response?.data?.message || 'Unable to sign in. Please try again.')
        } finally {
            setLoading(false)
        }
    }

    return (
        <main className="auth-page">
            <button className="auth-back" type="button" onClick={onBack} aria-label="Back to home">
                <span aria-hidden="true">←</span> Back
            </button>
            <section className="auth-card" aria-labelledby="login-title">
                <div className="auth-brand" aria-label="Snip">
                    <span className="brand-mark" aria-hidden="true">
                        <svg viewBox="0 0 24 24" fill="none"><path d="M9.5 14.5 14.5 9.5M7.25 16.75l-1 1a4.24 4.24 0 0 1-6-6l4-4a4.24 4.24 0 0 1 6 0M16.75 7.25l1-1a4.24 4.24 0 0 1 6 6l-4 4a4.24 4.24 0 0 1-6 0" transform="translate(1 1) scale(.92)" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>
                    </span>
                    <span>snip<span className="brand-period">.</span></span>
                </div>
                <div className="auth-heading">
                    <p className="auth-eyebrow">WELCOME BACK</p>
                    <h1 id="login-title">Sign in to <span>snip.</span></h1>
                    <p>Manage your links and keep sharing.</p>
                </div>
                <form className="auth-form" onSubmit={handleSubmit}>
                    <label htmlFor="login-email">Email address</label>
                    <div className="auth-input">
                        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M3 5h18v14H3V5Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" /><path d="m4 7 8 6 8-6" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" /></svg>
                        <input id="login-email" name="email" type="email" placeholder="you@example.com" value={form.email} onChange={updateField} required />
                    </div>
                    <label htmlFor="login-password">Password</label>
                    <div className="auth-input">
                        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="4" y="10" width="16" height="11" rx="2" stroke="currentColor" strokeWidth="1.7" /><path d="M8 10V7a4 4 0 0 1 8 0v3" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" /></svg>
                        <input id="login-password" name="password" type={showPassword ? 'text' : 'password'} placeholder="Enter your password" value={form.password} onChange={updateField} required />
                        <button className="password-toggle" type="button" onClick={() => setShowPassword((value) => !value)} aria-label={showPassword ? 'Hide password' : 'Show password'}>
                            {showPassword ? 'Hide' : 'Show'}
                        </button>
                    </div>
                    <div className="auth-options">
                        <button type="button" className="text-button">Forgot password?</button>
                    </div>
                    {message && <p className="auth-message" role="status">{message}</p>}
                    <button className="auth-submit" type="submit" disabled={loading}> {loading ? 'Signing in...' : 'Sign in'} <span aria-hidden="true">→</span></button>
                </form>
                <p className="auth-switch">New to snip? <button type="button" onClick={onSwitch}>Create an account</button></p>
            </section>
        </main>
    )
}

export default LoginForm
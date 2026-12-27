import { useState } from 'react'
import { apiRegisterUser } from '../api/register.api.js'

const RegistrationForm = ({ onBack, onSwitch }) => {
    const [form, setForm] = useState({ name: '', email: '', password: '', confirmPassword: '' })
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
            const data = await apiRegisterUser(form);
            console.log(data);
            setMessage(data.message || 'Account created successfully!')
        } catch (error) {
            setMessage(error.response?.data?.message || 'Unable to create account. Please try again.')
        } finally {
            setLoading(false)
        }
    }

    return (
        <main className="auth-page">
            <button className="auth-back" type="button" onClick={onBack} aria-label="Back to home">
                <span aria-hidden="true">←</span> Back
            </button>
            <section className="auth-card auth-card-registration" aria-labelledby="register-title">
                <div className="auth-brand" aria-label="Snip">
                    <span className="brand-mark" aria-hidden="true">
                        <svg viewBox="0 0 24 24" fill="none"><path d="M9.5 14.5 14.5 9.5M7.25 16.75l-1 1a4.24 4.24 0 0 1-6-6l4-4a4.24 4.24 0 0 1 6 0M16.75 7.25l1-1a4.24 4.24 0 0 1 6 6l-4 4a4.24 4.24 0 0 1-6 0" transform="translate(1 1) scale(.92)" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>
                    </span>
                    <span>snip<span className="brand-period">.</span></span>
                </div>
                <div className="auth-heading">
                    <p className="auth-eyebrow">GET STARTED</p>
                    <h1 id="register-title">Create your <span>account.</span></h1>
                    <p>Start sharing cleaner links in seconds.</p>
                </div>
                <form className="auth-form" onSubmit={handleSubmit}>
                    <label htmlFor="register-name">Full name</label>
                    <div className="auth-input">
                        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="12" cy="8" r="4" stroke="currentColor" strokeWidth="1.7" /><path d="M4 21a8 8 0 0 1 16 0" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" /></svg>
                        <input id="register-name" name="name" type="text" placeholder="Your name" value={form.name} onChange={updateField} required />
                    </div>
                    <label htmlFor="register-email">Email address</label>
                    <div className="auth-input">
                        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M3 5h18v14H3V5Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" /><path d="m4 7 8 6 8-6" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" /></svg>
                        <input id="register-email" name="email" type="email" placeholder="you@example.com" value={form.email} onChange={updateField} required />
                    </div>
                    <label htmlFor="register-password">Password</label>
                    <div className="auth-input">
                        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="4" y="10" width="16" height="11" rx="2" stroke="currentColor" strokeWidth="1.7" /><path d="M8 10V7a4 4 0 0 1 8 0v3" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" /></svg>
                        <input id="register-password" name="password" type={showPassword ? 'text' : 'password'} placeholder="At least 8 characters" value={form.password} onChange={updateField} minLength={8} required />
                        <button className="password-toggle" type="button" onClick={() => setShowPassword((value) => !value)}>{showPassword ? 'Hide' : 'Show'}</button>
                    </div>
                    {message && <p className="auth-message" role="status">{message}</p>}
                    <button className="auth-submit" type="submit" disabled={loading}>{loading ? 'Creating account...' : 'Create account'} <span aria-hidden="true">→</span></button>
                </form>
                <p className="auth-switch">Already have an account? <button type="button" onClick={onSwitch}>Sign in</button></p>
            </section>
        </main>
    )
}

export default RegistrationForm
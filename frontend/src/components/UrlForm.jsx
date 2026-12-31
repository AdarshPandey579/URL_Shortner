import { useState } from 'react'
import { createShortURL } from '../api/shortURL.api'
import { useAuth } from '../context/AuthContext'

const UrlForm = () => {
    const {user} = useAuth();
    const [url, setUrl] = useState('')
    const [shortUrl, setShortUrl] = useState('')
    const [error, setError] = useState('')
    const [isLoading, setIsLoading] = useState(false)
    const [copied, setCopied] = useState(false)

    const handleSubmit = async (event) => {
        event.preventDefault()
        setError('')
        setShortUrl('')
        setCopied(false)

        let parsedUrl
        try {
            parsedUrl = new URL(url)
        } catch {
            setError('Enter a valid URL, including https://')
            return
        }
        if (!['http:', 'https:'].includes(parsedUrl.protocol)) {
            setError('Only HTTP and HTTPS links can be shortened.')
            return
        }

        setIsLoading(true)
        try {
            const data = await createShortURL(url);
            if (!data.shortUrl) {
                throw new Error('Could not shorten that link. Please try again.')
            }
            setShortUrl(`https://snip-backend-rjeb.onrender.com/api/${data.shortUrl}`)
        } catch (requestError) {
            if (requestError.response?.status === 401) {
                setError('Please login to shorten URLs.');
            } else {
                setError(
                    requestError.response?.data?.message ||
                    'Something went wrong. Please try again.'
                );
            }
        } finally {
            setIsLoading(false)
        }
    }

    const handleCopy = async () => {
        try {
            await navigator.clipboard.writeText(shortUrl)
            setCopied(true)
        } catch {
            setError('Could not copy the link. You can select and copy it instead.')
        }
    }


    return (
        <div>
            <form className="shorten-card" onSubmit={handleSubmit}>
                <label htmlFor="url-input">Paste your long URL</label>
                <div className="input-row">
                    <span className="input-icon" aria-hidden="true">
                        <svg viewBox="0 0 24 24" fill="none">
                            <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                    </span>
                    <input
                        id="url-input"
                        type="url"
                        placeholder="https://example.com/your/very/long/link"
                        value={url}
                        onChange={(event) => setUrl(event.target.value)}
                        required
                        aria-describedby={error ? 'form-error' : undefined}
                    />
                    <button type="submit" disabled={isLoading}>
                        {isLoading ? 'Shortening…' : 'Shorten URL'}
                        {!isLoading && <span aria-hidden="true">→</span>}
                    </button>
                </div>
                {error && <p className="form-message error" id="form-error" role="alert">{error}</p>}

                {user && shortUrl && (
                    <div className="result" aria-live="polite">
                        <div className="result-heading">
                            <span className="success-dot" />
                            <span>Your short link is ready</span>
                        </div>
                        <div className="result-row">
                            <a href={shortUrl} target="_blank" rel="noreferrer">{shortUrl}</a>
                            <button className="copy-button" type="button" onClick={handleCopy}>
                                {copied ? 'Copied!' : 'Copy link'}
                            </button>
                        </div>
                    </div>
                )}
            </form>
        </div>
    )
}

export default UrlForm

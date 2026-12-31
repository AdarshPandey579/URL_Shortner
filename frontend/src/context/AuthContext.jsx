import { createContext, useContext, useEffect, useState } from 'react'
import { apiCheckAuth } from '../api/auth.api.js'
import { apiLogoutUser } from '../api/logout.api.js'

const AuthContext = createContext(null)

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null)
    const [loading, setLoading] = useState(true)

    const refreshAuth = async () => {
        const data = await apiCheckAuth()
        setUser(data.user)
    }

    useEffect(() => {
        const verifyAuth = async () => {
            try {
                const data = await apiCheckAuth()
                setUser(data.user)
            } catch (error) {
                setUser(null)
                if (error.response?.status !== 401) {
                    console.error('Auth verification failed:', error)
                }
            } finally {
                setLoading(false)
            }
        }

        verifyAuth()
    }, [])

    const logout = async () => {
        await apiLogoutUser()
        setUser(null)
    }

    return (
        <AuthContext.Provider value={{ user, loading, setLoading, refreshAuth, logout }}>
            {children}
        </AuthContext.Provider>
    )
}

export const useAuth = () => {
    const context = useContext(AuthContext)
    if (!context) {
        throw new Error('useAuth must be used within an AuthProvider')
    }
    return context
}

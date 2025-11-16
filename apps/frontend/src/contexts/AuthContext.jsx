import React, { createContext, useContext, useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { getStoredToken } from '../utils/auth'

const AuthContext = createContext()

export const useAuth = () => {
    const context = useContext(AuthContext)
    if (!context) {
        throw new Error('useAuth must be used within an AuthProvider')
    }
    return context
}

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null)
    const [isLoading, setIsLoading] = useState(true)
    const navigate = useNavigate()

    useEffect(() => {
        checkAuth()
    }, [])

    const checkAuth = () => {
        const token = getStoredToken()
        if (token) {
            // В реальном приложении здесь был бы запрос для проверки токена
            setUser({
                token,
                email: 'user@example.com',
                id: 1,
                name: 'Иван Иванов'
            })
        }
        setIsLoading(false)
    }

    const handleLogin = (userData) => {
        console.log('AuthContext: Login successful, navigating to /chat')
        setUser(userData)
        localStorage.setItem('authToken', userData.token)
        navigate('/chat', { replace: true })
    }

    const handleLogout = () => {
        console.log('AuthContext: Logging out, navigating to /login')
        setUser(null)
        localStorage.removeItem('authToken')
        navigate('/login', { replace: true })
    }

    const value = {
        user,
        isLoading,
        handleLogin,
        handleLogout
    }

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    )
}
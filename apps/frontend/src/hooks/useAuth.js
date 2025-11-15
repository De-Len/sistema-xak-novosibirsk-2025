import {useEffect, useState} from 'react'
import {useNavigate} from 'react-router-dom'
import {getStoredToken, isTokenValid} from '../utils/auth'

export const useAuth = () => {
    const [user, setUser] = useState(null)
    const [isLoading, setIsLoading] = useState(true)
    const navigate = useNavigate()

    useEffect(() => {
        checkAuth()
    }, [])

    const checkAuth = () => {
        const token = getStoredToken()
        if (token && isTokenValid(token)) {
            // В реальном приложении здесь был бы запрос для проверки токена
            setUser({token, email: 'user@example.com'})
        }
        setIsLoading(false)
    }

    const handleLogin = (userData) => {
        setUser(userData)
        localStorage.setItem('authToken', userData.token)
        navigate('/chat')
    }

    const handleLogout = () => {
        setUser(null)
        localStorage.removeItem('authToken')
        navigate('/login')
    }

    return {
        user,
        isLoading,
        handleLogin,
        handleLogout
    }
}
import React from 'react'
import { Navigate } from 'react-router-dom'
import { useAuth } from '../../contexts/AuthContext'

function ProtectedRoute({ children }) {
    const { user, isLoading } = useAuth()

    if (isLoading) {
        return (
            <div style={{
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                height: '100vh',
                background: '#0B242C',
                color: 'white'
            }}>
                Загрузка...
            </div>
        )
    }

    return user ? children : <Navigate to="/login" replace />
}

export default ProtectedRoute
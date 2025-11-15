export const getStoredToken = () => {
    return localStorage.getItem('authToken')
}

export const setStoredToken = (token) => {
    localStorage.setItem('authToken', token)
}

export const removeStoredToken = () => {
    localStorage.removeItem('authToken')
}

export const isTokenValid = (token) => {
    if (!token) return false
    // Здесь можно добавить проверку срока действия токена
    return true
}
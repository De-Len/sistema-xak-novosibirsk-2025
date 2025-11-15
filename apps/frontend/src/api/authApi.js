// Имитация реального API запроса
export const login = async (credentials) => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            // Валидация email
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
            if (!emailRegex.test(credentials.email)) {
                reject(new Error('Некорректный формат email'))
                return
            }

            // Валидация пароля
            if (credentials.password.length < 6) {
                reject(new Error('Пароль должен содержать минимум 6 символов'))
                return
            }

            // Mock успешного ответа
            if (credentials.email === 'user@example.com' && credentials.password === 'password') {
                resolve({
                    id: 1,
                    email: credentials.email,
                    name: 'Иван Иванов',
                    token: 'mock-jwt-token-12345',
                    role: 'user'
                })
            } else {
                reject(new Error('Неверный email или пароль'))
            }
        }, 1500) // Имитация задержки сети
    })
}

export const logout = async () => {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve({success: true})
        }, 500)
    })
}
import React, {useState} from 'react'
import {InputText} from 'primereact/inputtext';
import {Button} from 'primereact/button';
import {login} from '../../api/authApi'
import {useAuth} from '../../hooks/useAuth'
import styles from './LoginForm.module.css'

function LoginForm() {
    const [formData, setFormData] = useState({
        email: '',
        password: '',
        rememberMe: false
    })
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState('')

    const {handleLogin} = useAuth()

    const handleChange = (field, value) => {
        setFormData(prev => ({...prev, [field]: value}))
        setError('')
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        setLoading(true)
        setError('')

        try {
            const userData = await login(formData)
            handleLogin(userData)
        } catch (err) {
            setError(err.message || 'Ошибка авторизации')
        } finally {
            setLoading(false)
        }
    }

    const isFormValid = formData.email && formData.password

    return (
        <div className={styles.card}>
            <div className={styles.header}>
                <h1 className={styles.title}>
                    Вход в систему
                </h1>
                <p className={styles.subtitle}>
                    Введите ваши учетные данные для доступа к системе
                </p>
            </div>

            <form onSubmit={handleSubmit} className={styles.form}>
                <div className={styles.inputGroup}>
                    <InputText
                        label="Email"
                        type="email"
                        value={formData.email}
                        onChange={(e) => handleChange('email', e.target.value)}
                        placeholder="Введите ваш email"
                        required
                        fullWidth
                        className={styles.input}
                    />
                </div>

                <div className={styles.inputGroup}>
                    <InputText
                        label="Пароль"
                        type="password"
                        value={formData.password}
                        onChange={(e) => handleChange('password', e.target.value)}
                        placeholder="Введите ваш пароль"
                        required
                        fullWidth
                        className={styles.input}
                    />
                </div>

                {error && (
                    <div className={styles.error}>
                        <p color="error">
                            {error}
                        </p>
                    </div>
                )}

                <Button
                    type="submit"
                    variant="primary"
                    size="large"
                    loading={loading}
                    disabled={!isFormValid || loading}
                    fullWidth
                    className={styles.submitButton}
                >
                    Войти
                </Button>
            </form>
        </div>
    )
}

export default LoginForm
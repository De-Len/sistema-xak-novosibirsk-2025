import React from 'react'
import LoginForm from '../../components/LoginForm/LoginForm'
import styles from './LoginPage.module.css'

function LoginPage() {
    return (
        <div className={styles.page}>
            <div className={styles.background}>
                <div className={styles.gradientOverlay} />
            </div>
            <div className={styles.container}>
                <LoginForm />
            </div>
        </div>
    )
}

export default LoginPage
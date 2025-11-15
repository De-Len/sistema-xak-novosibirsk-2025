import {IconLock, IconUser} from '@tabler/icons-react';
import {Button} from 'primereact/button';
import {useState} from "react";
import {InputText} from 'primereact/inputtext';
import "./LoginPage.css"

function LoginPage() {
    const [id, setId] = useState('');
    const [password, setPassword] = useState('');

    return (
        <form className="login-form">
            <div className="form-content">
                <h1>Вход</h1>
                <div className="form-inputs">
                    <div className="input-row">
                        <IconUser/>
                        <InputText value={id} placeholder="ID" onChange={(e) => setId(e.target.value)}/>
                    </div>
                    <div className="input-row">
                        <IconLock/>
                        <InputText value={password} type="password" placeholder="Пароль"
                                   onChange={(e) => setPassword(e.target.value)}/>
                    </div>
                </div>
                <div className="form-buttons">
                    <Button label="Войти" rounded/>
                    <Button label="Забыли пароль?" rounded text/>
                </div>
            </div>
        </form>
    )
}

export default LoginPage
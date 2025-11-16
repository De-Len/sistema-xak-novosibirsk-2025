// src/pages/ChatPage/ChatPage.jsx
import React from 'react';
import Chat from '../../components/Chat/Chat';
import styles from './ChatPage.module.css';
import {IconDashboard, IconMessageCircle, IconReport} from '@tabler/icons-react';
import {Button} from "primereact/button";
import {useLocation, useNavigate} from "react-router-dom";

const ChatPage = () => {
    const navigate = useNavigate();
    const location = useLocation();

    // Определяем текущую страницу из пути
    const currentPage = location.pathname.split('/')[1] || 'chat';

    const menuItems = [
        {id: 'chat', label: 'Чат', icon: IconMessageCircle, path: '/chat'},
        {id: 'dashboard', label: 'Дашборд', icon: IconDashboard, path: '/dashboard'},
        {id: 'report', label: 'Отчёт', icon: IconReport, path: '/report'},
    ];

    const handleNavigation = (path) => {
        navigate(path);
    };

    return (
        <div className={styles.chatPage}>
            <nav className="navigation-sidebar">
                <div className="sidebar-content">
                    <div className="sidebar-nav">
                        {menuItems.map((item) => {
                            const Icon = item.icon;
                            const isActive = currentPage === item.id;
                            return (
                                <Button
                                    key={item.id}
                                    icon={<Icon size={24}/>}
                                    onClick={() => handleNavigation(item.path)}
                                    className={`nav-button ${isActive ? 'active' : ''}`}
                                    severity={isActive ? 'info' : 'secondary'}
                                    text
                                    tooltip={item.label}
                                    tooltipOptions={{position: 'right'}}
                                />
                            );
                        })}
                    </div>
                </div>
            </nav>
            <Chat />
        </div>
    );
};

export default ChatPage;
// src/pages/ChatPage/ChatPage.jsx
import React from 'react';
import Chat from '../../components/Chat/Chat';
import styles from './ChatPage.module.css';
import { IconMessageCircle, IconDashboard, IconReport } from '@tabler/icons-react';
import {Button} from "primereact/button";

const ChatPage = ({currentPage, navigateTo}) => {
    const menuItems = [
        { id: 'chat', label: 'Чат', icon: IconMessageCircle },
        { id: 'dashboard', label: 'Дашборд', icon: IconDashboard },
        { id: 'report', label: 'Отчёт', icon: IconReport },
    ];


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
                                    icon={<Icon size={24} />}
                                    onClick={() => navigateTo(item.id)}
                                    className={`nav-button ${isActive ? 'active' : ''}`}
                                    severity={isActive ? 'info' : 'secondary'}
                                    text
                                    tooltip={item.label}
                                    tooltipOptions={{ position: 'right' }}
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
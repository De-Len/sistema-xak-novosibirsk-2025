import "./ChatPage.css"
import {Button} from "primereact/button";
import { IconMessageCircle, IconDashboard, IconReport } from '@tabler/icons-react';

function ChatPage({ currentPage, navigateTo }) {
    const menuItems = [
        { id: 'chat', label: 'Чат', icon: IconMessageCircle },
        { id: 'dashboard', label: 'Дашборд', icon: IconDashboard },
        { id: 'report', label: 'Отчёт', icon: IconReport },
    ];

    return (
        <>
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
            <div className="chat-content">
                <h1>Чат с AI-ассистентом</h1>
                <p>Здесь будет интерфейс для общения с AI-ассистентом</p>
            </div>
        </>
    )
}

export default ChatPage;
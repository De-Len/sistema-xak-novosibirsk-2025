import "./ReportPage.css";
import {Button} from "primereact/button";
import { IconMessageCircle, IconDashboard, IconReport } from '@tabler/icons-react';
import "../ChatPage/ChatPage.css";

function ReportPage({ currentPage, navigateTo }) {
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
            <div className="report-page" style={{ marginLeft: '147px' }}>
            <h1 className="report-title">Отчёт</h1>

            <div className="report-bars">

                <div className="bar-block">
                    <div className="bar-label">Эмоциональное истощение</div>
                    <div className="bar-bg">
                        <div className="bar-fill green" style={{ width: "35%" }} />
                    </div>
                </div>

                <div className="bar-block">
                    <div className="bar-label">Деперсонализация</div>
                    <div className="bar-bg">
                        <div className="bar-fill red" style={{ width: "75%" }} />
                    </div>
                </div>

                <div className="bar-block">
                    <div className="bar-label">Деперсонализация</div>
                    <div className="bar-bg">
                        <div className="bar-fill red" style={{ width: "75%" }} />
                    </div>
                </div>
            </div>

            <div className="big-bar-section">
                <h2>Эмоциональное истощение</h2>
                <div className="bar-bg big">
                    <div className="bar-fill green" style={{ width: "60%" }} />
                </div>
            </div>

            <div className="recommendations">
                <h2 className="rec-title">Рекомендации</h2>

                <div className="rec-block">
                    <h3>Деперсонализация</h3>
                    <p>Тут будет ваш текст рекомендаций...</p>
                </div>

                <div className="rec-block">
                    <h3>Другая сфера</h3>
                    <p>Тут будет ваш текст рекомендаций...</p>
                </div>

                <div className="rec-block">
                    <h3>Другая сфера</h3>
                    <p>Тут будет ваш текст рекомендаций...</p>
                </div>
            </div>
        </div>
        </>
    );
}

export default ReportPage;

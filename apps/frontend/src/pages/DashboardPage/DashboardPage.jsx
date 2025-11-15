import "./DashboardPage.css";
import {Button} from "primereact/button";
import { IconMessageCircle, IconDashboard, IconReport } from '@tabler/icons-react';
import "../ChatPage/ChatPage.css";

function DashboardPage({ currentPage, navigateTo }) {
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
            <div className="dashboard-page" style={{ marginLeft: '147px' }}>

            <div className="dashboard-header">
                <h1>Dashboard</h1>

                <div className="header-buttons">
                    <button>Поделиться</button>
                    <button>Сохранить в Excel</button>
                </div>
            </div>

            <div className="dashboard-filters">
                <button>Все отделы</button>
                <button>Всё время</button>
                <input type="text" placeholder="Поиск" />
            </div>

            <div className="exhaustion-section">
                <h2>Эмоциональное истощение</h2>

                {[1,2,3,4].map(i => (
                    <div key={i} className="exhaustion-card">
                        <div>
                            <div className="name">ФИО Пользователя</div>
                            <div className="dep">Отдел</div>
                        </div>
                        <div className="value">0.98</div>
                    </div>
                ))}
            </div>

            <div className="right-cards">
                <div className="right-card">
                    <h3>Прошли тестирование</h3>
                    <div className="value-green">89%</div>
                </div>

                <div className="right-card">
                    <h3>Среднее значение индекса</h3>
                    <div className="value-red">0.74</div>
                </div>
            </div>

            <div className="charts">
                <div className="chart-card">
                    <h3>Депрессия</h3>
                    <div className="chart-placeholder"></div>
                </div>

                <div className="chart-card">
                    <h3>Стресс</h3>
                    <div className="chart-placeholder"></div>
                </div>
            </div>
        </div>
        </>
    );
}

export default DashboardPage;

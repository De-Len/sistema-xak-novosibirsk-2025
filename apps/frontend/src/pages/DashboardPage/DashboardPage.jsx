import React, {useState} from 'react';
import './DashboardPage.css';
import {IconDashboard, IconMessageCircle, IconReport} from "@tabler/icons-react";
import {Button} from "primereact/button";
import {useLocation, useNavigate} from "react-router-dom";

const Dashboard = () => {
    const navigate = useNavigate();
    const location = useLocation();

    // Определяем активную страницу из пути
    const currentPage = location.pathname.split('/')[1] || 'report';

    const menuItems = [
        {id: 'chat', label: 'Чат', icon: IconMessageCircle, path: '/chat'},
        {id: 'dashboard', label: 'Дашборд', icon: IconDashboard, path: '/dashboard'},
        {id: 'report', label: 'Отчёт', icon: IconReport, path: '/report'},
    ];

    const [activePeriod, setActivePeriod] = useState('Неделя');

    const handlePeriodClick = (period) => {
        setActivePeriod(period);
    };

    const handleNavigation = (path) => {
        navigate(path);
    };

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
            <div className="dashboard-container">
                <div className="main-content">
                    <header className="header">
                        <div className="header-controls">
                            <span className="control">Все отделы</span>
                            <span className="control">Всё время</span>
                            <input type="search" placeholder="Поиск" className="search"/>
                        </div>
                        <div className="header-buttons">
                            <button className="share-btn">Поделиться</button>
                            <button className="excel-btn">Сохранить в Excel</button>
                        </div>
                    </header>

                    <section className="date-section">
                        <div className="date-controls">
                            <div className="date-buttons">
                                <button
                                    className={activePeriod === 'День' ? 'active' : ''}
                                    onClick={() => handlePeriodClick('День')}
                                >
                                    День
                                </button>
                                <button
                                    className={activePeriod === 'Неделя' ? 'active' : ''}
                                    onClick={() => handlePeriodClick('Неделя')}
                                >
                                    Неделя
                                </button>
                                <button
                                    className={activePeriod === 'Месяц' ? 'active' : ''}
                                    onClick={() => handlePeriodClick('Месяц')}
                                >
                                    Месяц
                                </button>
                            </div>
                            <div className="date-range">
                                <button>27 декабря - 10 января</button>
                            </div>
                        </div>
                    </section>

                    <section className="emotion-stats">
                        <h2>Эмоциональное истощение</h2>
                        <div className="stats-grid">
                            <div className="department high">
                                <span>Отдел разработки</span>
                                <span>[ 0.99 ]</span>
                            </div>
                            <div className="department high">
                                <span>Отдел доставки</span>
                                <span>[ 0.98 ]</span>
                            </div>
                            <div className="department high">
                                <span>PR-отдел</span>
                                <span>[ 0.98 ]</span>
                            </div>
                            <div className="department high">
                                <span>AI-отдел</span>
                                <span>[ 0.98 ]</span>
                            </div>
                            <div className="department low">
                                <span>Бухгалтерия</span>
                                <span>[ 0.49 ]</span>
                            </div>
                            <div className="department low">
                                <span>Отдел фасовки</span>
                                <span>[ 0.18 ]</span>
                            </div>
                            <div className="department low">
                                <span>HR-отдел</span>
                                <span>[ 0.08 ]</span>
                            </div>
                            <div className="department low">
                                <span>Отдел менеджмента</span>
                                <span>[ 0.01 ]</span>
                            </div>
                        </div>
                        <div className="test-result">
                            <p>Прошли тестирование</p>
                            <span>89%</span>
                        </div>
                        <div className="average-index">
                            <p>Среднее значение индекса</p>
                            <span>[ 0.74 ]</span>
                        </div>
                    </section>

                    <section className="stress-depression">
                        <div className="stat">
                            <h3>Депрессия</h3>
                            <div className="graph">↑ 18</div>
                            <div className="percentage">+17%</div>
                        </div>
                        <div className="stat">
                            <h3>Стресс</h3>
                            <div className="graph">↑ 12</div>
                            <div className="percentage">+17%</div>
                        </div>
                    </section>
                </div>
            </div>
        </>
    );
};

export default Dashboard;

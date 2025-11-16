import React from "react";
import "./ReportPage.css";
import {useLocation, useNavigate} from "react-router-dom";

// Компонент прогресс-бара
const ProgressBar = ({value, max = 54, color = "green"}) => {
    const pct = Math.max(0, Math.min(100, (value / max) * 100));

    return (
        <div className={`rp-bar rp-bar--${color}`}>
            <div className="rp-bar-track"/>
            <div className="rp-bar-fill" style={{width: `${pct}%`}}/>
        </div>
    );
};

const ReportPage = () => {
    const navigate = useNavigate();
    const location = useLocation();

    // Определяем активную страницу из пути
    const currentPage = location.pathname.split('/')[1] || 'report';

    const emotionalExhaustion = 12;
    const dep1 = 38;
    const dep2 = 38;
    const indexValue = 0.48;

    const handleNavigation = (path) => {
        navigate(path);
    };

    const isActive = (page) => currentPage === page;

    return (
        <div className="rp-page">
            {/* --- ЛЕВОЕ МЕНЮ --- */}
            <aside className="rp-sidebar">
                <div className="rp-sidebar-top">
                    <button
                        className={`rp-nav-btn ${isActive('dashboard') ? 'rp-nav-btn--active' : ''}`}
                        onClick={() => handleNavigation('/dashboard')}
                    >
                        <span className="rp-nav-icon">▦</span>
                    </button>

                    <button
                        className={`rp-nav-btn ${isActive('chat') ? 'rp-nav-btn--active' : ''}`}
                        onClick={() => handleNavigation('/chat')}
                    >
                        <span className="rp-nav-icon">💬</span>
                    </button>
                </div>

                <div className="rp-sidebar-bottom">
                    <button
                        className={`rp-nav-btn ${isActive('report') ? 'rp-nav-btn--active' : ''}`}
                        onClick={() => handleNavigation('/report')}
                    >
                        <span className="rp-nav-icon">📄</span>
                    </button>

                    <button className="rp-nav-btn">
                        <span className="rp-nav-icon">🔔</span>
                    </button>
                </div>
            </aside>

            {/* --- КОНТЕНТ --- */}
            <main className="rp-main">
                <div className="rp-content">
                    <h1 className="rp-title">Отчёт</h1>

                    {/* --- 3 МЕТРИКИ --- */}
                    <section className="rp-top">
                        <div className="rp-top-left">
                            <div className="rp-metric-row">
                                <span className="rp-metric-label">Эмоциональное истощение</span>
                                <div className="rp-metric-bar">
                                    <ProgressBar value={emotionalExhaustion} color="green"/>
                                    <div className="rp-metric-scale">
                                        <span>[ 0 | 15 ]</span>
                                        <span>[ 16 | 24 ]</span>
                                        <span>[ 25 | 54 ]</span>
                                    </div>
                                </div>
                                <span className="rp-metric-value">€</span>
                            </div>

                            <div className="rp-metric-row">
                                <span className="rp-metric-label">Деперсонализация</span>
                                <div className="rp-metric-bar">
                                    <ProgressBar value={dep1} color="red"/>
                                    <div className="rp-metric-scale">
                                        <span>[ 0 | 15 ]</span>
                                        <span>[ 16 | 24 ]</span>
                                        <span>[ 25 | 54 ]</span>
                                    </div>
                                </div>
                                <span className="rp-metric-value rp-metric-value--danger">{dep1}</span>
                            </div>

                            <div className="rp-metric-row">
                                <span className="rp-metric-label">Деперсонализация</span>
                                <div className="rp-metric-bar">
                                    <ProgressBar value={dep2} color="red"/>
                                    <div className="rp-metric-scale">
                                        <span>[ 0 | 15 ]</span>
                                        <span>[ 16 | 24 ]</span>
                                        <span>[ 25 | 54 ]</span>
                                    </div>
                                </div>
                                <span className="rp-metric-value rp-metric-value--danger">{dep2}</span>
                            </div>
                        </div>
                    </section>

                    {/* --- ИНДЕКС --- */}
                    <section className="rp-index">
                        <h2 className="rp-section-title">Эмоциональное истощение</h2>
                        <div className="rp-index-bar-wrapper">
                            <span className="rp-index-edge">0</span>
                            <ProgressBar value={indexValue} max={1} color="green"/>
                            <span className="rp-index-edge">1</span>
                        </div>
                        <p className="rp-index-value">
                            [ Значение индекса: <span>{indexValue}</span> ]
                        </p>
                    </section>

                    {/* --- РЕКОМЕНДАЦИИ --- */}
                    <section className="rp-recs">
                        <h2 className="rp-section-title">Рекомендации</h2>
                        <div className="rp-recs-layout">
                            <div className="rp-recs-text">
                                <p className="rp-rec-line">
                                    <span className="rp-rec-label">Деперсонализация:</span> улучшить то-то и это, текст,
                                    текст...
                                </p>
                                <p className="rp-rec-line">
                                    <span className="rp-rec-label">Другая сфера:</span> рекомендации, что улучшить
                                    здесь...
                                </p>
                                <p className="rp-rec-line">
                                    <span className="rp-rec-label">Другая сфера:</span> более длинный текст и
                                    рекомендации...
                                </p>
                            </div>
                            <div className="rp-recs-cards">
                                <div className="rp-rec-card rp-rec-card--primary">
                                    <div className="rp-rec-card-title">Перейти</div>
                                </div>
                                <div className="rp-rec-card rp-rec-card--secondary">
                                    <div className="rp-rec-card-title">Кабинет</div>
                                </div>
                                <div className="rp-rec-card rp-rec-card--ghost">
                                    <div className="rp-rec-card-title">Подробнее</div>
                                </div>
                            </div>
                        </div>
                    </section>
                </div>
            </main>
        </div>
    );
};

export default ReportPage;

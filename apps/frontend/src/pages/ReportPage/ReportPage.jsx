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

  const data = location.state;

  if (!data) {
    return <p>Нет данных для отчёта. Пожалуйста, пройдите чат сначала.</p>;
  }

  // Берем нужные аргументы для графиков
  const {
    emotional_exhaustion,
    depersonalization,
    reduction_of_achievements,
    burnout_index,
    recommendations
  } = data.content;

  // Определяем активную страницу из пути
  const currentPage = location.pathname.split('/')[1] || 'report';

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
                  <ProgressBar value={emotional_exhaustion} color="green"/>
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
                  <ProgressBar value={depersonalization} color="red"/>
                  <div className="rp-metric-scale">
                    <span>[ 0 | 15 ]</span>
                    <span>[ 16 | 24 ]</span>
                    <span>[ 25 | 54 ]</span>
                  </div>
                </div>
                <span className="rp-metric-value rp-metric-value--danger">{depersonalization}</span>
              </div>

              <div className="rp-metric-row">
                <span className="rp-metric-label">Редукция проф. достижений</span>
                <div className="rp-metric-bar">
                  <ProgressBar value={reduction_of_achievements} color="red"/>
                  <div className="rp-metric-scale">
                    <span>[ 0 | 15 ]</span>
                    <span>[ 16 | 24 ]</span>
                    <span>[ 25 | 54 ]</span>
                  </div>
                </div>
                <span className="rp-metric-value rp-metric-value--danger">{reduction_of_achievements}</span>
              </div>
            </div>
          </section>

          {/* --- ИНДЕКС --- */}
          <section className="rp-index">
            <h2 className="rp-section-title">Эмоциональное истощение</h2>
            <div className="rp-index-bar-wrapper">
              <span className="rp-index-edge">0</span>
              <ProgressBar value={burnout_index} max={1} color="green"/>
              <span className="rp-index-edge">1</span>
            </div>
            <p className="rp-index-value">
              [ Значение индекса: <span>{burnout_index}</span> ]
            </p>
          </section>

          {/* --- РЕКОМЕНДАЦИИ --- */}
          <section className="rp-recs">
            <h2 className="rp-section-title">Рекомендации</h2>
            <div className="rp-recs-layout">
              <div className="rp-recs-text">
                <p className="rp-rec-line">
                  {recommendations}
                </p>
              </div>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
};

export default ReportPage;

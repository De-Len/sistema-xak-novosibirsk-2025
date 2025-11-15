import './App.css'
import { useState } from 'react'
import LoginPage from "./pages/LoginPage/LoginPage.jsx";
import ChatPage from "./pages/ChatPage/ChatPage.jsx";
import DashboardPage from "./pages/DashboardPage/DashboardPage.jsx";
import ReportPage from "./pages/ReportPage/ReportPage.jsx";

function App() {
    const [currentPage, setCurrentPage] = useState('chat'); // 'login', 'chat', 'dashboard', 'report'

    // Функция для навигации между страницами
    const navigateTo = (page) => {
        setCurrentPage(page);
    };

    // Рендерим выбранную страницу
    const renderPage = () => {
        switch (currentPage) {
            case 'login':
                return <LoginPage />;
            case 'chat':
                return <ChatPage currentPage={currentPage} navigateTo={navigateTo} />;
            case 'dashboard':
                return <DashboardPage currentPage={currentPage} navigateTo={navigateTo} />;
            case 'report':
                return <ReportPage currentPage={currentPage} navigateTo={navigateTo} />;
            default:
                return <ChatPage currentPage={currentPage} navigateTo={navigateTo} />;
        }
    };

    return (
        <>
            {renderPage()}
        </>
    )
}

export default App

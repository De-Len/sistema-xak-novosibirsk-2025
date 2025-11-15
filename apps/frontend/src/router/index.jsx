// src/router/index.jsx (добавление нового роута)
import React, {useState} from 'react';
import {Navigate, Route, Routes} from 'react-router-dom';
import ChatPage from '../pages/ChatPage/ChatPage';
import LoginPage from "../pages/LoginPage/LoginPage.jsx";

// Добавить в существующие роуты:
const Router = () => {
    const [currentPage, setCurrentPage] = useState('chat'); // 'login', 'chat', 'dashboard', 'report'

    // Функция для навигации между страницами
    const navigateTo = (page) => {
        setCurrentPage(page);
    };


    return (
        <Routes>
            <Route path="/" element={<Navigate to="/login" replace/>}/>
            <Route path="/login" element={<LoginPage/>}/>
            <Route path="/chat" element={<ChatPage currentPage={currentPage} navigateTo={navigateTo}/>}/>
            <Route path="*" element={<Navigate to="/login" replace/>}/>
        </Routes>
    );
};

export default Router;
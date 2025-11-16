// src/router/index.jsx (добавление нового роута)
import React from 'react';
import {Navigate, Route, Routes} from 'react-router-dom';
import ChatPage from '../pages/ChatPage/ChatPage';
import LoginPage from "../pages/LoginPage/LoginPage.jsx";
import ReportPage from "../pages/ReportPage/ReportPage.jsx";
import DashboardPage from "../pages/DashboardPage/DashboardPage.jsx";

// Добавить в существующие роуты:
const Router = () => {

    return (
        <Routes>
            <Route path="/" element={<Navigate to="/login" replace/>}/>
            <Route path="/login" element={<LoginPage/>}/>
            <Route path="/chat" element={<ChatPage/>}/>
            <Route path="*" element={<Navigate to="/login" replace/>}/>
            <Route path="/report" element={<ReportPage/>}/>
            <Route path="/dashboard" element={<DashboardPage/>}/>
        </Routes>
    );
};

export default Router;
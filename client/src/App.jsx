import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Landing from './pages/Landing';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Editor from './pages/Editor';

// 인증 보호 라우트 (간단한 버전)
const PrivateRoute = ({ children }) => {
  const token = localStorage.getItem('token');
  // SKIP_AUTH 모드가 server측에만 있으므로 클라이언트는 일단 토큰 존재 여부로 판단
  // 실제 프로젝트에서는 더 정교한 체크 필요
  return token ? children : <Navigate to="/login" />;
};

function App() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/login" element={<Login />} />
      <Route 
        path="/dashboard" 
        element={
          <PrivateRoute>
            <Dashboard />
          </PrivateRoute>
        } 
      />
      <Route path="/editor" element={<Editor />} />
      <Route 
        path="/editor/:projectId" 
        element={
          <PrivateRoute>
            <Editor />
          </PrivateRoute>
        } 
      />
    </Routes>
  );
}

export default App;

import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Sidebar from './components/Sidebar';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import UrlScanner from './pages/UrlScanner';
import EmailAnalyzer from './pages/EmailAnalyzer';
import MessageScanner from './pages/MessageScanner';
import JobVerifier from './pages/JobVerifier';
import './index.css';

function ProtectedRoute({ children }) {
  const { user, loading } = useAuth();
  if (loading) return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100vh', gap: '12px' }}>
      <div className="loading-spinner" style={{ width: '32px', height: '32px' }} />
      <span style={{ fontFamily: 'var(--font-mono)', color: 'var(--accent-cyan)' }}>CyberShield AI</span>
    </div>
  );
  return user ? children : <Navigate to="/login" />;
}

function AppLayout({ children }) {
  return (
    <div className="app-layout">
      <div className="bg-orb bg-orb-1" />
      <div className="bg-orb bg-orb-2" />
      <Sidebar />
      <main className="main-content">{children}</main>
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/dashboard" element={<ProtectedRoute><AppLayout><Dashboard /></AppLayout></ProtectedRoute>} />
          <Route path="/scan/url" element={<ProtectedRoute><AppLayout><UrlScanner /></AppLayout></ProtectedRoute>} />
          <Route path="/scan/email" element={<ProtectedRoute><AppLayout><EmailAnalyzer /></AppLayout></ProtectedRoute>} />
          <Route path="/scan/message" element={<ProtectedRoute><AppLayout><MessageScanner /></AppLayout></ProtectedRoute>} />
          <Route path="/scan/job" element={<ProtectedRoute><AppLayout><JobVerifier /></AppLayout></ProtectedRoute>} />
          <Route path="*" element={<Navigate to="/dashboard" />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

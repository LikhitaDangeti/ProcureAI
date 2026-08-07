import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation, useNavigate } from 'react-router-dom';
import { AuthProvider } from './components/auth/AuthContext';
import { ProtectedRoute } from './components/auth/ProtectedRoute';
import { ToastProvider } from './components/origin/Toast';
import { LenisProvider } from './components/layout/LenisProvider';
import { GlobalCanvas } from './components/3d/GlobalCanvas';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { ThemeProvider } from './components/theme/ThemeContext';
import { LogtoProvider, LogtoConfig, useHandleSignInCallback } from '@logto/react';

import { LandingPage } from './pages/LandingPage';
import { AuthPage } from './pages/AuthPage';
import { DashboardPage } from './pages/DashboardPage';
import { AgentsPage } from './pages/AgentsPage';
import { ChatPage } from './pages/ChatPage';
import { SettingsPage } from './pages/SettingsPage';

const logtoConfig: LogtoConfig = {
  endpoint: import.meta.env.VITE_LOGTO_ENDPOINT || 'https://mock.logto.app',
  appId: import.meta.env.VITE_LOGTO_APPID || 'mock_app_id',
};

const CallbackPage: React.FC = () => {
  const navigate = useNavigate();
  const { isLoading } = useHandleSignInCallback(() => {
    navigate('/dashboard');
  });

  return (
    <div className="min-h-screen flex flex-col items-center justify-center font-mono text-xs text-slate-400 gap-4">
      <div className="w-6 h-6 border-2 border-emerald-500 border-t-transparent rounded-full animate-spin" />
      <span>Completing OIDC Authentication Callback...</span>
    </div>
  );
};

const AppLayout: React.FC = () => {
  const location = useLocation();
  const isAuthPage = location.pathname === '/login' || location.pathname === '/signup' || location.pathname === '/callback';

  return (
    <div className="relative min-h-screen bg-[#09090b] text-slate-100 flex flex-col justify-between selection:bg-emerald-500/30 selection:text-emerald-300">
      {/* Smooth static CSS ambient background */}
      <GlobalCanvas />

      {/* Main Navbar */}
      <Navbar />

      {/* Page Routing Views */}
      <div className="flex-1">
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/agents" element={<AgentsPage />} />
          <Route path="/login" element={<AuthPage />} />
          <Route path="/signup" element={<AuthPage />} />
          <Route path="/callback" element={<CallbackPage />} />
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <DashboardPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/chat"
            element={
              <ProtectedRoute>
                <ChatPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/settings"
            element={
              <ProtectedRoute>
                <SettingsPage />
              </ProtectedRoute>
            }
          />
        </Routes>
      </div>

      {/* Footer */}
      {!isAuthPage && <Footer />}
    </div>
  );
};

export function App() {
  return (
    <LogtoProvider config={logtoConfig}>
      <AuthProvider>
        <ThemeProvider>
          <ToastProvider>
            <Router>
              <LenisProvider>
                <AppLayout />
              </LenisProvider>
            </Router>
          </ToastProvider>
        </ThemeProvider>
      </AuthProvider>
    </LogtoProvider>
  );
}

export default App;

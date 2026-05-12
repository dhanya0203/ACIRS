import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import Sidebar from './components/Sidebar';
import Dashboard from './pages/Dashboard';
import Logs from './pages/Logs';
import Threats from './pages/Threats';
import Investigation from './pages/Investigation';
import Replay from './pages/Replay';
import Reports from './pages/Reports';
import Admin from './pages/Admin';
import Login from './pages/Login';
import GraphicReply from './pages/GraphicReply';
import { AuthProvider, useAuth } from './context/AuthContext';

function PrivateRoute({ children }) {
  const { isAuthenticated } = useAuth();
  return isAuthenticated ? children : <Navigate to="/login" />;
}

function AppLayout({ children }) {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  
  return (
    <div className="flex h-screen overflow-hidden bg-acris-dark">
      <Sidebar isOpen={sidebarOpen} setIsOpen={setSidebarOpen} />
      <main className="flex-1 overflow-y-auto relative">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(59,130,246,0.05),transparent)] pointer-events-none" />
        <div className="p-4 md:p-8 relative z-10">
          {children}
        </div>
      </main>
    </div>
  );
}

function App() {
  return (
    <AuthProvider>
      <Router future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <Toaster 
          position="top-right"
          toastOptions={{
            style: {
              background: '#111827',
              color: '#fff',
              border: '1px solid #374151',
            },
          }}
        />
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/" element={
            <PrivateRoute>
              <AppLayout>
                <Dashboard />
              </AppLayout>
            </PrivateRoute>
          } />
          <Route path="/logs" element={
            <PrivateRoute>
              <AppLayout>
                <Logs />
              </AppLayout>
            </PrivateRoute>
          } />
          <Route path="/threats" element={
            <PrivateRoute>
              <AppLayout>
                <Threats />
              </AppLayout>
            </PrivateRoute>
          } />
          <Route path="/investigation" element={
            <PrivateRoute>
              <AppLayout>
                <Investigation />
              </AppLayout>
            </PrivateRoute>
          } />
          <Route path="/replay" element={
            <PrivateRoute>
              <AppLayout>
                <Replay />
              </AppLayout>
            </PrivateRoute>
          } />
          <Route path="/reports" element={
            <PrivateRoute>
              <AppLayout>
                <Reports />
              </AppLayout>
            </PrivateRoute>
          } />
          <Route path="/admin" element={
            <PrivateRoute>
              <AppLayout>
                <Admin />
              </AppLayout>
            </PrivateRoute>
          } />
          <Route path="/graphic-lab" element={
            <PrivateRoute>
              <AppLayout>
                <GraphicReply />
              </AppLayout>
            </PrivateRoute>
          } />
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;

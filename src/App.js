// src/App.js - VERSIÓN COMPLETA
import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './auth/AuthContext';
import MainLayout from './components/layout/MainLayout';
import Home from './components/Home';
import Login from './components/auth/Login';
import LoteList from './components/comprador/LoteList';
import Carrito from './components/comprador/Carrito';
import DashboardAdmin from './components/admin/DashboardAdmin';
import CompraExitosa from './components/comprador/CompraExitosa';

// Componente para rutas protegidas
const ProtectedRoute = ({ children, requireAdmin = false }) => {
  const { isAuthenticated, loading, isAdmin } = useAuth();

  if (loading) {
    return <div className="flex justify-content-center align-items-center min-h-screen">
      <i className="pi pi-spin pi-spinner text-4xl text-primary"></i>
    </div>;
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" />;
  }

  if (requireAdmin && !isAdmin()) {
    return <Navigate to="/" />;
  }

  return children;
};

const AppRoutes = () => {
  return (
    <Routes>
      {/* Rutas públicas */}
      <Route path="/" element={<MainLayout />}>
        <Route index element={<Home />} />
        <Route path="lotes" element={<LoteList />} />
        <Route path="carrito" element={<Carrito />} />
        <Route path="compra-exitosa" element={<CompraExitosa />} />
        
        {/* Rutas protegidas - Admin */}
        <Route path="admin" element={
          <ProtectedRoute requireAdmin>
            <DashboardAdmin />
          </ProtectedRoute>
        } />
        
        {/* Más rutas de admin aquí (si las necesitas) */}
        <Route path="*" element={<Navigate to="/" />} />
      </Route>

      {/* Rutas de auth fuera del layout */}
      <Route path="/login" element={<Login />} />
    </Routes>
  );
};

function App() {
  return (
    <AuthProvider>
      <AppRoutes />
    </AuthProvider>
  );
}

export default App;
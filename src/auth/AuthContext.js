// src/auth/AuthContext.js - VERSIÓN CORREGIDA
import React, { createContext, useState, useContext, useEffect } from 'react';
import api from '../config/axios';

// 1. Crear el contexto
const AuthContext = createContext(null);

// 2. Hook personalizado para usar el contexto
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth debe ser usado dentro de un AuthProvider');
  }
  return context;
};

// 3. Proveedor del contexto
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    console.log('🔄 AuthProvider - Cargando datos de localStorage');
    
    const loadUserData = () => {
      try {
        const token = localStorage.getItem('token');
        const userData = localStorage.getItem('user');
        
        if (token && userData) {
          const parsedUser = JSON.parse(userData);
          console.log('✅ Usuario cargado de localStorage:', parsedUser.correo);
          setUser(parsedUser);
        }
      } catch (error) {
        console.error('❌ Error cargando usuario:', error);
        localStorage.removeItem('token');
        localStorage.removeItem('user');
      } finally {
        setLoading(false);
      }
    };
    
    loadUserData();
  }, []);

  const login = async (email, password) => {
    
    try {
      const response = await api.post('/api/usuario/login', { 
        correo: email, 
        password 
      });
            
      const { usuario, token } = response.data;
      
      // Guardar en localStorage
      localStorage.setItem('token', token);
      localStorage.setItem('user', JSON.stringify(usuario));
      
      api.defaults.headers.common['Authorization'] = `Bearer ${token}`;

      setUser(usuario);
      
      return { success: true, usuario };
      
    }catch (error) {
    console.error('Error en login:', error);
    return { 
      success: false, 
      message: error.response?.data?.msg || 'Error en el login' 
    };
  }
};

  const logout = () => {
    console.log('🚪 logout() llamado');
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
    window.location.href = '/login';
  };

  const isAdmin = () => {
    return user?.tipo === 'admin';
  };

  const isComprador = () => {
    return user?.tipo === 'comprador';
  };

  const value = {
    user,
    loading,
    login,
    logout,
    isAdmin,
    isComprador,
    isAuthenticated: !!user
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

// 4. NO export default si ya usas named exports
// export default AuthContext; // ← NO hagas esto si usas named exports
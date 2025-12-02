// src/components/layout/MainLayout.js
import React, { useState } from 'react';
import { Outlet, Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../auth/AuthContext';
import { Menubar } from 'primereact/menubar';
import { Sidebar } from 'primereact/sidebar';
import { Button } from 'primereact/button';
import { Card } from 'primereact/card';
import 'primereact/resources/themes/lara-light-indigo/theme.css';

const MainLayout = () => {
  const { user, logout, isAdmin } = useAuth();
  const navigate = useNavigate();
  const [sidebarVisible, setSidebarVisible] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const items = [
    {
      label: 'Inicio',
      icon: 'pi pi-home',
      command: () => navigate('/')
    },
    {
      label: 'Lotes',
      icon: 'pi pi-box',
      command: () => navigate('/lotes')
    },
    {
      label: 'Comprar',
      icon: 'pi pi-shopping-cart',
      command: () => navigate('/carrito')
    },
    isAdmin() && {
      label: 'Administración',
      icon: 'pi pi-cog',
      items: [
        {
          label: 'Dashboard',
          icon: 'pi pi-chart-bar',
          command: () => navigate('/admin')
        },
        {
          label: 'Gestionar Lotes',
          icon: 'pi pi-box',
          command: () => navigate('/admin/lotes')
        },
        {
          label: 'Gestionar Especies',
          icon: 'pi pi-fish',
          command: () => navigate('/admin/especies')
        },
        {
          label: 'Reportes',
          icon: 'pi pi-chart-line',
          command: () => navigate('/admin/reportes')
        }
      ]
    }
  ].filter(Boolean);

  const start = (
    <div className="flex align-items-center">
      <i className="pi pi-fish text-2xl mr-2" style={{ color: 'var(--primary-color)' }}></i>
      <span className="text-xl font-bold" style={{ color: 'var(--dark-color)' }}>
        Lonja Veracruzana
      </span>
    </div>
  );

  const end = user ? (
    <div className="flex align-items-center gap-2">
      <span className="font-medium">{user.nombre}</span>
      <Button 
        icon="pi pi-sign-out" 
        label="Salir" 
        severity="secondary"
        onClick={handleLogout}
        className="p-button-text"
      />
    </div>
  ) : (
    <Button 
      label="Iniciar Sesión" 
      icon="pi pi-sign-in"
      onClick={() => navigate('/login')}
    />
  );

  return (
    <div className="min-h-screen flex flex-column">
      <Menubar 
        model={items} 
        start={start} 
        end={end}
        className="shadow-2"
        style={{ backgroundColor: 'white' }}
      />
      
      <div className="md:hidden p-2">
        <Button 
          icon="pi pi-bars" 
          onClick={() => setSidebarVisible(true)}
          className="p-button-text"
        />
      </div>

      <Sidebar 
        visible={sidebarVisible} 
        onHide={() => setSidebarVisible(false)}
        className="md:hidden"
      >
        <div className="flex flex-column gap-3">
          {items.map((item, index) => (
            <Button 
              key={index}
              label={item.label}
              icon={item.icon}
              className="p-button-text justify-start"
              onClick={() => {
                item.command?.();
                setSidebarVisible(false);
              }}
            />
          ))}
        </div>
      </Sidebar>

      <main className="flex-grow-1 p-3 md:p-4">
        <Outlet />
      </main>

      <footer className="bg-gray-900 text-white p-4">
        <div className="container mx-auto text-center">
          <p>© 2024 Lonja Veracruzana - Todos los derechos reservados</p>
          <p className="text-gray-400 mt-2">
            Av. del Mar 123, Veracruz, México | Tel: 229 123 4567
          </p>
        </div>
      </footer>
    </div>
  );
};

export default MainLayout;
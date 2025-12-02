import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Menu.css';
import Swal from 'sweetalert2'; 

const Menu = () => {
  const navigate = useNavigate();
  const [usuario, setUsuario] = useState(null);

  useEffect(() => {
    const usuarioGuardado = localStorage.getItem('usuario');
    const rol = localStorage.getItem('rol');

    if (!usuarioGuardado) {
      navigate('/');
      return;
    }
    if (rol !== 'admin') {
      navigate('/tienda');
      return;
    }

    setUsuario(JSON.parse(usuarioGuardado));
  }, [navigate]);

  const cerrarSesion = () => {
    localStorage.removeItem('usuario');
    navigate('/');
    
    Swal.fire({
      icon: 'success',
      title: 'Hasta pronto',
      text: 'Tu sesión ha finalizado correctamente.',
      timer: 1500,
      showConfirmButton: false
    });
  };

  return (
    <div className="menu-container">
      
      <header className="menu-header">
        <div className="header-text">
          <h1>Panel Administrativo</h1>
          <p className="welcome-text">Bienvenido, <strong>{usuario?.nombre}</strong></p>
        </div>
        <button className="btn-logout" onClick={cerrarSesion}>
          Desconectar
        </button>
      </header>

      <div className="menu-list">

        {/* Opción 1: Antes Compras */}
        <div className="menu-item" onClick={() => navigate('/compras')}>
          <div className="item-icon">📊</div>
          <div className="item-info">
            <h3>Bitácora de Ventas</h3>
            <p>Auditoría de ingresos y reportes financieros.</p>
          </div>
          <div className="item-arrow">→</div>
        </div>

        {/* Opción 2: Antes Lotes */}
        <div className="menu-item" onClick={() => navigate('/lotes')}>
          <div className="item-icon">📥</div>
          <div className="item-info">
            <h3>Recepción de Mercancía</h3>
            <p>Registro de stock entrante y control de origen.</p>
          </div>
          <div className="item-arrow">→</div>
        </div>

        {/* Opción 3: Antes Productos */}
        <div className="menu-item" onClick={() => navigate('/productos')}>
          <div className="item-icon">📋</div>
          <div className="item-info">
            <h3>Inventario Maestro</h3>
            <p>Catálogo general de especies disponibles.</p>
          </div>
          <div className="item-arrow">→</div>
        </div>

        {/* Opción 4: Antes Compradores */}
        <div className="menu-item" onClick={() => navigate('/compradores')}>
          <div className="item-icon">📇</div>
          <div className="item-info">
            <h3>Cartera de Clientes</h3>
            <p>Base de datos de usuarios y mayoristas.</p>
          </div>
          <div className="item-arrow">→</div>
        </div>

        {/* Opción 5: Antes Tipos */}
        <div className="menu-item" onClick={() => navigate('/tipos')}>
          <div className="item-icon">🏷️</div>
          <div className="item-info">
            <h3>Clasificación</h3>
            <p>Gestión de familias y categorías.</p>
          </div>
          <div className="item-arrow">→</div>
        </div>

      </div>
    </div>
  );
};

export default Menu;
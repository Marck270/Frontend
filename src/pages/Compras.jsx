import { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import Swal from 'sweetalert2';
import './Compras.css';

const Compras = () => {
  const [transacciones, setTransacciones] = useState([]);
  const [loading, setLoading] = useState(true);
  
  const [notaSeleccionada, setNotaSeleccionada] = useState(null);
  const [showModalNota, setShowModalNota] = useState(false);
  
  const navigate = useNavigate();

  useEffect(() => {
    const usuarioGuardado = localStorage.getItem('usuario');
    if (!usuarioGuardado) {
      navigate('/');
      return;
    }
    const rol = localStorage.getItem('rol');
    if (rol !== 'admin') {
      navigate('/tienda'); 
    }
  }, [navigate]);

  const cargarDatos = async (silencioso = false) => {
    try {
      const response = await axios.get('https://api-lonja-backend.onrender.com/api/compras');
      setTransacciones(response.data);
      if (!silencioso) setLoading(false);
    } catch (error) {
      console.error(error);
      if (!silencioso) {
        setLoading(false);
      }
    }
  };

  useEffect(() => {
    cargarDatos();
    const intervalo = setInterval(() => {
      cargarDatos(true); 
    }, 5000);
    return () => clearInterval(intervalo);
  }, []);

  const handleEliminar = async (id) => {
    const confirm = await Swal.fire({
      title: '¿Suprimir registro?',
      text: "Esta acción anulará la operación financiera en la base de datos.",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#ff6b6b',
      confirmButtonText: 'Confirmar anulación',
      cancelButtonText: 'Cancelar'
    });

    if (confirm.isConfirmed) {
      try {
        await axios.delete(`https://api-lonja-backend.onrender.com/api/compras/${id}`);
        Swal.fire('Anulado', 'La transacción ha sido removida del historial.', 'success');
        cargarDatos();
      } catch (error) {
        Swal.fire('Error', 'No fue posible anular el registro.', 'error');
      }
    }
  };

  const visualizarNota = (compra) => {
    setNotaSeleccionada(compra);
    setShowModalNota(true);
  };

  const formatearFecha = (fecha) => {
    if (!fecha) return 'Sin fecha';
    return new Date(fecha).toLocaleString('es-MX', {
      day: '2-digit', month: 'short', year: 'numeric', 
      hour: '2-digit', minute: '2-digit'
    });
  };

  const getImgUrl = (img) => {
    if (!img) return 'https://via.placeholder.com/100x100?text=N/A';
    if (img.startsWith('http')) return img; 
    return `/imagenes/${img}`;
  };

  return (
    <div className="compras-container">
      <div className="admin-header">
        <div className="header-title">
            <h1>Bitácora de Transacciones</h1>
            <p style={{margin:0, fontSize:'0.9rem', color:'#666'}}>Control de Operaciones Comerciales</p>
        </div>
        
        <div className="header-actions-group">
            <button onClick={() => navigate('/menu')} className="btn-volver">
              ← Regresar al Panel
            </button>
        </div>
      </div>

      {loading ? <p style={{textAlign:'center', marginTop:'50px', color:'#666'}}>Sincronizando registros...</p> : (
        <div className="compras-grid">
          {transacciones.map((t) => {
            const clienteNombre = t.Comprador ? `${t.Comprador.nombre} ${t.Comprador.apellido_paterno}` : 'Usuario de Baja';
            const lote = t.Lote || {}; 
            const especies = lote.Especies || [];
            const producto = especies.length > 0 ? especies[0] : null;
            const nombreMercancia = producto ? producto.nombre : (t.Lote ? `Lote Genérico #${t.id_lte}` : 'Item no disponible');
            const imgRef = producto ? producto.imagen : null;

            return (
              <div className="venta-card" key={t.id_cmp}>
                
                {/* Cabecera: Fecha e ID */}
                <div className="card-top">
                    <span className="fecha-badge">📅 {formatearFecha(t.fecha)}</span>
                    <span className="id-badge">Folio: #{t.id_cmp}</span>
                </div>

                {/* Cuerpo: Imagen y Datos */}
                <div className="card-body-content">
                    <div className="img-wrapper">
                        <img src={getImgUrl(imgRef)} alt="ref" />
                    </div>
                    <div className="info-wrapper">
                        <h3 className="prod-title">{nombreMercancia}</h3>
                        <p className="client-name">👤 <strong>Adquirente:</strong> {clienteNombre}</p>
                        <p className="lote-info">📦 <strong>Ref. Lote:</strong> {t.id_lte}</p>
                    </div>
                </div>

                {/* Precio */}
                <div className="card-price-row">
                    <span className="label-total">Importe Neto:</span>
                    <span className="amount-total">${parseFloat(t.precio_total).toFixed(2)}</span>
                </div>

                {/* Acciones */}
                <div className="card-actions-row">
                  <button className="btn-card-action btn-factura" onClick={() => visualizarNota(t)}>
                    📄 Ver Nota
                  </button>
                  <button className="btn-card-action btn-borrar" onClick={() => handleEliminar(t.id_cmp)} title="Anular Operación">
                    🗑️
                  </button>
                </div>
              </div>
            );
          })}
          
          {transacciones.length === 0 && (
            <div className="empty-state">
                <p>No se han localizado operaciones en la base de datos.</p>
            </div>
          )}
        </div>
      )}

      {/* MODAL NOTA DE VENTA */}
      {showModalNota && notaSeleccionada && (
        <div className="modal-overlay">
          <div className="modal-content-factura paper-effect">
            <div className="hoja-factura">
              <div className="factura-header">
                <h2>LONJA VERACRUZ</h2>
                <p>Comprobante de Operación</p>
                <div className="folio-box">Ref. Interna: #{notaSeleccionada.id_cmp.toString().padStart(6, '0')}</div>
              </div>

              <div className="factura-body">
                 <div className="factura-section">
                    <strong>Datos del Receptor:</strong><br/>
                    {notaSeleccionada.Comprador?.nombre} {notaSeleccionada.Comprador?.apellido_paterno}<br/>
                    <small>{notaSeleccionada.Comprador?.correo || 'Sin contacto digital'}</small>
                 </div>
                 <div className="factura-section right">
                    <strong>Emisión:</strong> {formatearFecha(notaSeleccionada.fecha)}<br/>
                    <strong>Origen:</strong> Lote #{notaSeleccionada.id_lte}
                 </div>
              </div>

              <table className="tabla-factura-clean">
                <thead>
                    <tr>
                        <th>Concepto</th>
                        <th>Valor</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>
                            {notaSeleccionada.Lote?.Especies?.[0]?.nombre || 'Mercancía General'}<br/>
                            <small>Tarifa por unidad (kg): ${parseFloat(notaSeleccionada.precio_kilo_final).toFixed(2)}</small>
                        </td>
                        <td>${parseFloat(notaSeleccionada.precio_total).toFixed(2)}</td>
                    </tr>
                </tbody>
              </table>
              
              <div className="factura-total">
                  <span>Monto Liquidado:</span>
                  <span>${parseFloat(notaSeleccionada.precio_total).toFixed(2)}</span>
              </div>
            </div>
            <div style={{padding:'20px', textAlign:'right', background:'#f9f9f9', borderTop:'1px solid #eee'}}>
                <button className="btn-cerrar-modal" onClick={() => setShowModalNota(false)}>Cerrar Visualización</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Compras;
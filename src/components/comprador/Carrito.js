// src/components/comprador/Carrito.js - VERSIÓN CORREGIDA
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card } from 'primereact/card';
import { Button } from 'primereact/button';
import { InputNumber } from 'primereact/inputnumber';
import { DataTable } from 'primereact/datatable';
import { Column } from 'primereact/column';
import { Dialog } from 'primereact/dialog';
import { InputText } from 'primereact/inputtext';
import { useCart } from '../../hooks/useCart';
import api from '../../config/axios';
import './Carrito.css';

const Carrito = () => {
  const { cart, updateQuantity, removeFromCart, clearCart, getTotal } = useCart();
  const [dialogVisible, setDialogVisible] = useState(false);
  const [compradorData, setCompradorData] = useState({
    nombre: '',
    apellido_paterno: '',
    apellido_materno: '',
    direccion: '',
    correo: ''
  });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const cantidadBodyTemplate = (rowData) => (
    <InputNumber
      value={rowData.cantidad}
      onValueChange={(e) => updateQuantity(rowData.id_lte, e.value)}
      min={1}
      max={rowData.kilos}
      showButtons
    />
  );

  const precioBodyTemplate = (rowData) => (
    <span>${rowData.precio_kilo_salida}/kg</span>
  );

  const subtotalBodyTemplate = (rowData) => (
    <span>${rowData.subtotal.toFixed(2)}</span>
  );

  const accionesBodyTemplate = (rowData) => (
    <Button
      icon="pi pi-trash"
      className="p-button-danger p-button-rounded p-button-text"
      onClick={() => removeFromCart(rowData.id_lte)}
    />
  );

  const handleCheckout = async () => {
    setLoading(true);
    
    try {
      // 1. Crear comprador
      const compradorRes = await api.post('/comprador/crear', compradorData);
      
      // 2. Crear compra por cada item
      const comprasPromises = cart.map(item =>
        api.post('/compra/crear', {
          id_lte: item.id_lte,
          codigo_cpr: compradorRes.data.codigo_cpr,
          precio_kilo_final: item.precio_kilo_salida,
          precio_total: item.subtotal,
          fecha_cmp: new Date().toISOString()
        })
      );
      
      await Promise.all(comprasPromises);
      
      // 3. Limpiar carrito y mostrar éxito
      clearCart();
      setDialogVisible(false);
      
      // 4. Redirigir a confirmación
      navigate('/compra-exitosa');
      
    } catch (error) {
      console.error('Error en checkout:', error);
      alert('Error al procesar la compra');
    } finally {
      setLoading(false);
    }
  };

  const footerContent = (
    <div className="flex justify-content-end gap-2">
      <Button 
        label="Cancelar" 
        icon="pi pi-times" 
        onClick={() => setDialogVisible(false)}
        className="p-button-text" 
      />
      <Button 
        label="Confirmar Compra" 
        icon="pi pi-check" 
        onClick={handleCheckout}
        loading={loading}
      />
    </div>
  );

  return (
    <div className="carrito">
      <div className="mb-4">
        <h1 className="text-3xl font-bold">Carrito de Compras</h1>
        <p className="text-gray-600">Revisa y confirma tu pedido</p>
      </div>

      {cart.length === 0 ? (
        <Card className="text-center py-6">
          <i className="pi pi-shopping-cart text-6xl text-gray-400 mb-3"></i>
          <h3 className="text-xl font-bold mb-2">Tu carrito está vacío</h3>
          <p className="text-gray-600 mb-4">
            Agrega algunos lotes para comenzar
          </p>
          <Button 
            label="Explorar Lotes" 
            icon="pi pi-box"
            onClick={() => navigate('/lotes')}
          />
        </Card>
      ) : (
        <>
          <Card className="mb-4">
            <DataTable value={cart} className="p-datatable-sm">
              <Column field="id_lte" header="Lote"></Column>
              <Column field="kilos" header="Kilos Totales"></Column>
              <Column 
                field="precio_kilo_salida" 
                header="Precio/kg" 
                body={precioBodyTemplate}
              ></Column>
              <Column 
                field="cantidad" 
                header="Cantidad" 
                body={cantidadBodyTemplate}
              ></Column>
              <Column 
                field="subtotal" 
                header="Subtotal" 
                body={subtotalBodyTemplate}
              ></Column>
              <Column 
                header="Acciones" 
                body={accionesBodyTemplate}
              ></Column>
            </DataTable>
          </Card>

          <div className="grid">
            <div className="col-12 md:col-6">
              <Card title="Resumen de Compra">
                <div className="space-y-3">
                  <div className="flex justify-content-between">
                    <span>Subtotal:</span>
                    <span>${getTotal().toFixed(2)}</span>
                  </div>
                  <div className="flex justify-content-between">
                    <span>Envío:</span>
                    <span>$0.00</span>
                  </div>
                  <div className="flex justify-content-between">
                    <span>IVA (16%):</span>
                    <span>${(getTotal() * 0.16).toFixed(2)}</span>
                  </div>
                  <div className="flex justify-content-between text-xl font-bold pt-3 border-top-1">
                    <span>Total:</span>
                    <span>${(getTotal() * 1.16).toFixed(2)}</span>
                  </div>
                </div>
              </Card>
            </div>
            
            <div className="col-12 md:col-6">
              <Card title="Acciones">
                <div className="flex flex-column gap-3">
                  <Button 
                    label="Continuar Comprando" 
                    icon="pi pi-arrow-left"
                    onClick={() => navigate('/lotes')}
                    className="p-button-outlined"
                  />
                  <Button 
                    label="Proceder al Pago" 
                    icon="pi pi-credit-card"
                    onClick={() => setDialogVisible(true)}
                  />
                  <Button 
                    label="Vaciar Carrito" 
                    icon="pi pi-trash"
                    onClick={clearCart}
                    className="p-button-danger p-button-outlined"
                  />
                </div>
              </Card>
            </div>
          </div>

          <Dialog 
            header="Datos del Comprador" 
            visible={dialogVisible} 
            style={{ width: '50vw' }}
            footer={footerContent}
            onHide={() => setDialogVisible(false)}
          >
            <div className="p-fluid grid">
              <div className="col-12 md:col-6">
                <div className="field">
                  <label htmlFor="nombre">Nombre</label>
                  <InputText
                    id="nombre"
                    value={compradorData.nombre}
                    onChange={(e) => setCompradorData({...compradorData, nombre: e.target.value})}
                    required
                  />
                </div>
              </div>
              <div className="col-12 md:col-6">
                <div className="field">
                  <label htmlFor="apellido_paterno">Apellido Paterno</label>
                  <InputText
                    id="apellido_paterno"
                    value={compradorData.apellido_paterno}
                    onChange={(e) => setCompradorData({...compradorData, apellido_paterno: e.target.value})}
                    required
                  />
                </div>
              </div>
              <div className="col-12 md:col-6">
                <div className="field">
                  <label htmlFor="apellido_materno">Apellido Materno</label>
                  <InputText
                    id="apellido_materno"
                    value={compradorData.apellido_materno}
                    onChange={(e) => setCompradorData({...compradorData, apellido_materno: e.target.value})}
                    required
                  />
                </div>
              </div>
              <div className="col-12 md:col-6">
                <div className="field">
                  <label htmlFor="correo">Correo Electrónico</label>
                  <InputText
                    id="correo"
                    value={compradorData.correo}
                    onChange={(e) => setCompradorData({...compradorData, correo: e.target.value})}
                    type="email"
                    required
                  />
                </div>
              </div>
              <div className="col-12">
                <div className="field">
                  <label htmlFor="direccion">Dirección</label>
                  <InputText
                    id="direccion"
                    value={compradorData.direccion}
                    onChange={(e) => setCompradorData({...compradorData, direccion: e.target.value})}
                    required
                  />
                </div>
              </div>
            </div>
          </Dialog>
        </>
      )}
    </div>
  );
};

export default Carrito;
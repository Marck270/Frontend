// src/components/comprador/LoteList.js
import React, { useState, useEffect } from 'react';
import { Card } from 'primereact/card';
import { Button } from 'primereact/button';
import { InputNumber } from 'primereact/inputnumber';
import { Tag } from 'primereact/tag';
import { Dialog } from 'primereact/dialog';
import { useCart } from '../../hooks/useCart';
import api from '../../config/axios';
import './LoteList.css';

const LoteList = () => {
  const [lotes, setLotes] = useState([]);
  const [selectedLote, setSelectedLote] = useState(null);
  const [loading, setLoading] = useState(true);
  const [dialogVisible, setDialogVisible] = useState(false);
  const [quantity, setQuantity] = useState(1);
  
  const { addToCart } = useCart();

  useEffect(() => {
    fetchLotes();
  }, []);

  const fetchLotes = async () => {
    try {
      const response = await api.get('/lote/todos');
      setLotes(response.data);
    } catch (error) {
      console.error('Error cargando lotes:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddToCart = (lote) => {
    setSelectedLote(lote);
    setQuantity(1);
    setDialogVisible(true);
  };

  const confirmAddToCart = () => {
    if (selectedLote && quantity > 0) {
      addToCart({
        ...selectedLote,
        cantidad: quantity,
        subtotal: selectedLote.precio_kilo_salida * quantity
      });
      setDialogVisible(false);
    }
  };

  const footerContent = (
    <div>
      <Button 
        label="Cancelar" 
        icon="pi pi-times" 
        onClick={() => setDialogVisible(false)}
        className="p-button-text" 
      />
      <Button 
        label="Agregar" 
        icon="pi pi-check" 
        onClick={confirmAddToCart}
        autoFocus 
      />
    </div>
  );

  return (
    <div className="lote-list">
      <div className="mb-4">
        <h1 className="text-3xl font-bold">Lotes Disponibles</h1>
        <p className="text-gray-600">
          Selecciona los lotes que deseas comprar
        </p>
      </div>

      <div className="grid">
        {lotes.map((lote) => (
          <div key={lote.id_lte} className="col-12 md:col-6 lg:col-4">
            <Card 
              title={`Lote #${lote.id_lte}`}
              subTitle={
                <div className="flex align-items-center gap-2 mt-2">
                  <Tag 
                    value={lote.disponibilidad ? 'Disponible' : 'Agotado'} 
                    severity={lote.disponibilidad ? 'success' : 'danger'}
                  />
                  <Tag 
                    value={`${lote.kilos} kg`} 
                    severity="info"
                  />
                </div>
              }
              footer={
                <div className="flex justify-content-between">
                  <span className="text-xl font-bold text-primary">
                    ${lote.precio_kilo_salida}/kg
                  </span>
                  <Button 
                    label="Agregar" 
                    icon="pi pi-cart-plus"
                    disabled={!lote.disponibilidad}
                    onClick={() => handleAddToCart(lote)}
                  />
                </div>
              }
              className="h-full"
            >
              <div className="mb-3">
                <img 
                  src={lote.imagen || 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400'}
                  alt={`Lote ${lote.id_lte}`}
                  className="w-full h-48 object-cover rounded"
                />
              </div>
              <div className="space-y-2">
                <div className="flex justify-content-between">
                  <span className="font-medium">Cajas:</span>
                  <span>{lote.numero_cajas}</span>
                </div>
                <div className="flex justify-content-between">
                  <span className="font-medium">Fecha:</span>
                  <span>{new Date(lote.fecha_lte).toLocaleDateString()}</span>
                </div>
                <div className="flex justify-content-between">
                  <span className="font-medium">Total:</span>
                  <span className="font-bold">
                    ${(lote.kilos * lote.precio_kilo_salida).toLocaleString()}
                  </span>
                </div>
              </div>
            </Card>
          </div>
        ))}
      </div>

      <Dialog 
        header="Agregar al Carrito" 
        visible={dialogVisible} 
        style={{ width: '50vw' }}
        footer={footerContent}
        onHide={() => setDialogVisible(false)}
      >
        {selectedLote && (
          <div className="p-4">
            <h3 className="text-xl font-bold mb-3">{`Lote #${selectedLote.id_lte}`}</h3>
            <div className="mb-4">
              <p>Precio por kilo: <strong>${selectedLote.precio_kilo_salida}</strong></p>
              <p>Kilos disponibles: <strong>{selectedLote.kilos} kg</strong></p>
            </div>
            
            <div className="field">
              <label htmlFor="quantity" className="block mb-2">
                Cantidad (kg)
              </label>
              <InputNumber
                id="quantity"
                value={quantity}
                onValueChange={(e) => setQuantity(e.value)}
                min={1}
                max={selectedLote.kilos}
                showButtons
                className="w-full"
              />
            </div>

            <div className="mt-4 p-3 bg-gray-50 rounded">
              <div className="flex justify-content-between mb-2">
                <span>Subtotal:</span>
                <span className="font-bold">
                  ${(selectedLote.precio_kilo_salida * quantity).toFixed(2)}
                </span>
              </div>
            </div>
          </div>
        )}
      </Dialog>
    </div>
  );
};

export default LoteList;
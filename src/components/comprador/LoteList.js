// src/components/comprador/LoteList.js - VERSIÓN ACTUALIZADA
import React, { useState, useEffect } from 'react';
import { Card } from 'primereact/card';
import { Button } from 'primereact/button';
import { InputNumber } from 'primereact/inputnumber';
import { Tag } from 'primereact/tag';
import { Dialog } from 'primereact/dialog';
import { Carousel } from 'primereact/carousel';
import { useCart } from '../../hooks/useCart';
import { lotesAPI } from '../../services/api';
import { especiesAPI } from '../../services/api';
import './LoteList.css';

const LoteList = () => {
  const [lotes, setLotes] = useState([]);
  const [especiesPorLote, setEspeciesPorLote] = useState({});
  const [selectedLote, setSelectedLote] = useState(null);
  const [loading, setLoading] = useState(true);
  const [dialogVisible, setDialogVisible] = useState(false);
  const [quantity, setQuantity] = useState(1);
  const [especiesLoading, setEspeciesLoading] = useState({});
  
  const { addToCart } = useCart();

  useEffect(() => {
    fetchLotes();
  }, []);

  const fetchLotes = async () => {
    try {
      const response = await lotesAPI.getAll();
      setLotes(response.data);
    } catch (error) {
      console.error('Error cargando lotes:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchEspeciesForLote = async (loteId) => {
    if (especiesPorLote[loteId]) return;
    
    setEspeciesLoading(prev => ({ ...prev, [loteId]: true }));
    
    try {
      const response = await especiesAPI.getByLote(loteId);
      setEspeciesPorLote(prev => ({
        ...prev,
        [loteId]: response.data
      }));
    } catch (error) {
      console.error('Error cargando especies:', error);
    } finally {
      setEspeciesLoading(prev => ({ ...prev, [loteId]: false }));
    }
  };

  const handleAddToCart = (lote) => {
    setSelectedLote(lote);
    setQuantity(1);
    setDialogVisible(true);
    
    // Cargar especies del lote si no están cargadas
    if (!especiesPorLote[lote.id_lte]) {
      fetchEspeciesForLote(lote.id_lte);
    }
  };

  const confirmAddToCart = () => {
    if (selectedLote && quantity > 0 && quantity <= selectedLote.kilos) {
      addToCart({
        ...selectedLote,
        cantidad: quantity,
        subtotal: selectedLote.precio_kilo_salida * quantity
      });
      setDialogVisible(false);
      setQuantity(1);
    }
  };

  const especieTemplate = (especie) => {
    return (
      <div className="p-3">
        <Card className="h-full">
          <div className="text-center">
            {especie.imagen_url ? (
              <img 
                src={especie.imagen_url} 
                alt={especie.nombre}
                className="w-full h-32 object-cover rounded mb-3"
              />
            ) : (
              <div className="h-32 flex align-items-center justify-content-center bg-gray-100 rounded mb-3">
                <i className="pi pi-image text-4xl text-gray-400"></i>
              </div>
            )}
            <h4 className="font-bold mb-2">{especie.nombre}</h4>
            <Tag 
              value={especie.disponibilidad ? 'Disponible' : 'Agotado'} 
              severity={especie.disponibilidad ? 'success' : 'danger'}
              className="mb-2"
            />
            <p className="text-sm text-gray-600">{especie.descripcion || 'Sin descripción'}</p>
          </div>
        </Card>
      </div>
    );
  };

  const loteFooter = (lote) => (
    <div className="flex justify-content-between align-items-center">
      <div>
        <span className="text-xl font-bold text-primary">
          ${lote.precio_kilo_salida}/kg
        </span>
        <div className="text-sm text-gray-600">
          Total: ${(lote.kilos * lote.precio_kilo_salida).toLocaleString()}
        </div>
      </div>
      <Button 
        label="Comprar" 
        icon="pi pi-cart-plus"
        onClick={() => handleAddToCart(lote)}
        disabled={lote.kilos <= 0}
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
                    value={lote.kilos > 0 ? 'Disponible' : 'Agotado'} 
                    severity={lote.kilos > 0 ? 'success' : 'danger'}
                  />
                  <Tag 
                    value={`${lote.kilos} kg`} 
                    severity="info"
                  />
                </div>
              }
              footer={loteFooter(lote)}
              className="h-full"
            >
              <div className="mb-3">
                <div className="text-center p-3 bg-gray-100 rounded">
                  <i className="pi pi-box text-4xl text-primary"></i>
                  <p className="mt-2 font-bold">{lote.numero_cajas} Cajas</p>
                </div>
              </div>
              
              <div className="space-y-2">
                <div className="flex justify-content-between">
                  <span className="font-medium">Fecha:</span>
                  <span>{new Date(lote.fecha_lte).toLocaleDateString()}</span>
                </div>
                <div className="flex justify-content-between">
                  <span className="font-medium">Precio/kg:</span>
                  <span className="font-bold">${lote.precio_kilo_salida}</span>
                </div>
                
                {/* Mostrar especies del lote */}
                {especiesPorLote[lote.id_lte] && (
                  <div className="mt-3">
                    <h5 className="font-bold mb-2">Especies en este lote:</h5>
                    <div className="flex flex-wrap gap-1">
                      {especiesPorLote[lote.id_lte].map(especie => (
                        <Tag 
                          key={especie.id_epe}
                          value={especie.nombre}
                          severity={especie.disponibilidad ? 'success' : 'warning'}
                          className="text-xs"
                        />
                      ))}
                    </div>
                  </div>
                )}
                
                {!especiesPorLote[lote.id_lte] && !especiesLoading[lote.id_lte] && (
                  <Button 
                    label="Ver especies" 
                    icon="pi pi-eye"
                    className="p-button-text p-button-sm w-full mt-2"
                    onClick={() => fetchEspeciesForLote(lote.id_lte)}
                  />
                )}
                
                {especiesLoading[lote.id_lte] && (
                  <div className="text-center py-2">
                    <i className="pi pi-spin pi-spinner text-primary"></i>
                  </div>
                )}
              </div>
            </Card>
          </div>
        ))}
      </div>

      <Dialog 
        header={`Comprar Lote #${selectedLote?.id_lte}`} 
        visible={dialogVisible} 
        style={{ width: '50vw' }}
        onHide={() => setDialogVisible(false)}
        footer={
          <div className="flex justify-content-end gap-2">
            <Button 
              label="Cancelar" 
              icon="pi pi-times" 
              onClick={() => setDialogVisible(false)}
              className="p-button-text"
            />
            <Button 
              label="Agregar al Carrito" 
              icon="pi pi-check"
              onClick={confirmAddToCart}
              disabled={!quantity || quantity > selectedLote?.kilos}
            />
          </div>
        }
      >
        {selectedLote && (
          <div className="p-4">
            <div className="mb-4">
              <h3 className="text-xl font-bold mb-2">Detalles del Lote</h3>
              <div className="grid">
                <div className="col-6">
                  <p><strong>Kilos disponibles:</strong> {selectedLote.kilos} kg</p>
                  <p><strong>Cajas:</strong> {selectedLote.numero_cajas}</p>
                </div>
                <div className="col-6">
                  <p><strong>Precio por kilo:</strong> ${selectedLote.precio_kilo_salida}</p>
                  <p><strong>Fecha:</strong> {new Date(selectedLote.fecha_lte).toLocaleDateString()}</p>
                </div>
              </div>
            </div>
            
            {/* Mostrar especies del lote en un carrusel */}
            {especiesPorLote[selectedLote.id_lte] && (
              <div className="mb-4">
                <h4 className="font-bold mb-2">Especies incluidas:</h4>
                <Carousel
                  value={especiesPorLote[selectedLote.id_lte]}
                  numVisible={3}
                  numScroll={1}
                  itemTemplate={especieTemplate}
                  responsiveOptions={[
                    { breakpoint: '1024px', numVisible: 2 },
                    { breakpoint: '768px', numVisible: 1 }
                  ]}
                />
              </div>
            )}
            
            <div className="field">
              <label htmlFor="quantity" className="block mb-2 font-bold">
                Cantidad a comprar (kg)
              </label>
              <div className="flex align-items-center gap-3">
                <InputNumber
                  id="quantity"
                  value={quantity}
                  onValueChange={(e) => setQuantity(e.value)}
                  min={1}
                  max={selectedLote.kilos}
                  showButtons
                  className="w-6"
                />
                <span className="text-gray-600">
                  Máximo: {selectedLote.kilos} kg
                </span>
              </div>
            </div>

            <div className="mt-4 p-3 bg-gray-50 rounded">
              <div className="flex justify-content-between mb-2">
                <span>Subtotal:</span>
                <span className="font-bold">
                  ${(selectedLote.precio_kilo_salida * quantity).toFixed(2)}
                </span>
              </div>
              <div className="flex justify-content-between">
                <span>IVA (16%):</span>
                <span>
                  ${(selectedLote.precio_kilo_salida * quantity * 0.16).toFixed(2)}
                </span>
              </div>
              <div className="flex justify-content-between font-bold text-lg mt-2 pt-2 border-top-1">
                <span>Total:</span>
                <span>
                  ${(selectedLote.precio_kilo_salida * quantity * 1.16).toFixed(2)}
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
// src/components/comprador/CompraExitosa.js
import React from 'react';
import { Link } from 'react-router-dom';
import { Card } from 'primereact/card';
import { Button } from 'primereact/button';

const CompraExitosa = () => {
  return (
    <div className="flex justify-content-center align-items-center min-h-screen bg-gray-50">
      <div className="w-full md:w-6 lg:w-4">
        <Card className="shadow-3 text-center">
          <div className="mb-4">
            <i className="pi pi-check-circle text-6xl text-green-500 mb-3"></i>
            <h1 className="text-3xl font-bold">¡Compra Exitosa!</h1>
            <p className="text-gray-600 mt-2">
              Tu pedido ha sido procesado correctamente.
            </p>
            <p className="text-gray-600">
              Recibirás un correo con los detalles de tu compra.
            </p>
          </div>

          <div className="space-y-3">
            <Link to="/lotes">
              <Button 
                label="Seguir Comprando" 
                icon="pi pi-box"
                className="w-full"
              />
            </Link>
            <Link to="/">
              <Button 
                label="Volver al Inicio" 
                icon="pi pi-home"
                className="w-full p-button-outlined"
              />
            </Link>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default CompraExitosa;
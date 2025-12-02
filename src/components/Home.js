// src/components/Home.js
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Card } from 'primereact/card';
import { Button } from 'primereact/button';
import { Carousel } from 'primereact/carousel';
import { Tag } from 'primereact/tag';
import './Home.css';

const Home = () => {
  const navigate = useNavigate();

  const productos = [
    {
      id: 1,
      nombre: 'Atún Aleta Amarilla',
      descripcion: 'Fresco del Golfo de México',
      precio: '$120/kg',
      imagen: 'https://images.unsplash.com/photo-1574781330858-1d49dedce84e?w=600'
    },
    {
      id: 2,
      nombre: 'Camarón Blanco',
      descripcion: 'Cultivado de manera sostenible',
      precio: '$180/kg',
      imagen: 'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w-600'
    },
    {
      id: 3,
      nombre: 'Róbalo',
      descripcion: 'Pescado fresco de primera calidad',
      precio: '$150/kg',
      imagen: 'https://images.unsplash.com/photo-1564507004663-b6dfb3e2ede5?w-600'
    }
  ];

  const productosTemplate = (producto) => (
    <div className="p-3">
      <Card
        title={producto.nombre}
        subTitle={producto.descripcion}
        className="shadow-2 h-full"
        footer={
          <div className="flex justify-content-between align-items-center">
            <span className="text-xl font-bold text-primary">{producto.precio}</span>
            <Button 
              label="Ver detalles" 
              icon="pi pi-eye"
              onClick={() => navigate('/lotes')}
            />
          </div>
        }
      >
        <img 
          src={producto.imagen} 
          alt={producto.nombre}
          className="w-full h-48 object-cover rounded mb-3"
        />
      </Card>
    </div>
  );

  return (
    <div className="home-container">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-overlay">
          <div className="hero-content">
            <h1 className="hero-title">Lonja Veracruzana</h1>
            <p className="hero-subtitle">
              Pesca fresca y sostenible directa del Golfo de México
            </p>
            <div className="flex gap-3 justify-content-center mt-4">
              <Button 
                label="Explorar Lotes" 
                icon="pi pi-box" 
                size="large"
                onClick={() => navigate('/lotes')}
              />
              <Button 
                label="¿Cómo comprar?" 
                icon="pi pi-question-circle" 
                size="large"
                className="p-button-outlined"
                onClick={() => navigate('#como-comprar')}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-6 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid">
            <div className="col-12 md:col-4 text-center">
              <div className="p-4">
                <i className="pi pi-ship text-5xl text-primary mb-3"></i>
                <h3 className="text-2xl font-bold">+20 Años</h3>
                <p className="text-gray-600">De experiencia en el sector</p>
              </div>
            </div>
            <div className="col-12 md:col-4 text-center">
              <div className="p-4">
                <i className="pi pi-tags text-5xl text-primary mb-3"></i>
                <h3 className="text-2xl font-bold">+100 Especies</h3>
                <p className="text-gray-600">Diferentes marinas disponibles</p>
              </div>
            </div>
            <div className="col-12 md:col-4 text-center">
              <div className="p-4">
                <i className="pi pi-users text-5xl text-primary mb-3"></i>
                <h3 className="text-2xl font-bold">+500 Clientes</h3>
                <p className="text-gray-600">Satisfechos en todo México</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Productos Destacados */}
      <section className="py-6">
        <div className="container mx-auto px-4">
          <div className="text-center mb-5">
            <Tag value="Novedades" severity="success" className="mb-3" />
            <h2 className="text-3xl font-bold">Productos Destacados</h2>
            <p className="text-gray-600 mt-2">
              Descubre nuestras mejores capturas de la semana
            </p>
          </div>
          
          <Carousel
            value={productos}
            numVisible={3}
            numScroll={1}
            responsiveOptions={[
              { breakpoint: '1024px', numVisible: 2 },
              { breakpoint: '768px', numVisible: 1 }
            ]}
            itemTemplate={productosTemplate}
            circular
            autoplayInterval={3000}
          />
        </div>
      </section>

      {/* Cómo Funciona */}
      <section id="como-comprar" className="py-6 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-5">¿Cómo Comprar?</h2>
          <div className="grid">
            <div className="col-12 md:col-3 text-center">
              <div className="step-card">
                <div className="step-number">1</div>
                <i className="pi pi-search text-4xl text-primary mb-3"></i>
                <h3 className="text-xl font-bold mb-2">Explora Lotes</h3>
                <p>Revisa nuestra selección de lotes disponibles</p>
              </div>
            </div>
            <div className="col-12 md:col-3 text-center">
              <div className="step-card">
                <div className="step-number">2</div>
                <i className="pi pi-shopping-cart text-4xl text-primary mb-3"></i>
                <h3 className="text-xl font-bold mb-2">Selecciona</h3>
                <p>Elige la cantidad de cada lote que deseas</p>
              </div>
            </div>
            <div className="col-12 md:col-3 text-center">
              <div className="step-card">
                <div className="step-number">3</div>
                <i className="pi pi-user-edit text-4xl text-primary mb-3"></i>
                <h3 className="text-xl font-bold mb-2">Regístrate</h3>
                <p>Completa tus datos como comprador</p>
              </div>
            </div>
            <div className="col-12 md:col-3 text-center">
              <div className="step-card">
                <div className="step-number">4</div>
                <i className="pi pi-check-circle text-4xl text-primary mb-3"></i>
                <h3 className="text-xl font-bold mb-2">Confirma</h3>
                <p>Finaliza tu compra y recibe confirmación</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contacto */}
      <section className="py-6">
        <div className="container mx-auto px-4">
          <Card className="custom-gradient text-white">
            <div className="grid align-items-center">
              <div className="col-12 md:col-8">
                <h2 className="text-3xl font-bold mb-3">¿Listo para comprar pescado fresco?</h2>
                <p className="text-lg opacity-90">
                  Únete a nuestra comunidad de compradores y obtén los mejores productos del mar
                </p>
              </div>
              <div className="col-12 md:col-4 text-center">
                <Button 
                  label="Comenzar Ahora" 
                  icon="pi pi-arrow-right"
                  className="p-button-lg p-button-raised"
                  onClick={() => navigate('/registro')}
                />
              </div>
            </div>
          </Card>
        </div>
      </section>
    </div>
  );
};

export default Home;
import { useNavigate } from 'react-router-dom';
import './Home.css';

const Home = () => {
  const navigate = useNavigate();

  const productosDestacados = [
    { id: 1, nombre: "Almeja Reina", precio: "$85.00 / kg", desc: "Sabor exquisito y versatilidad.", img: "images/Almejas.jpg" },
    { id: 2, nombre: "Camarón", precio: "$120.00 / kg", desc: "Ideal para cócteles.", img: "images/Camaron.jpg" },
    { id: 3, nombre: "Pulpo", precio: "$160.00 / kg", desc: "Captura del día.", img: "images/Pulpo.jpg" },
    { id: 4, nombre: "Jaiba Azul", precio: "$95.00 / kg", desc: "Excelente para caldos.", img: "images/Jaiba.jpg" }
  ];

  return (
    <div className="home-container">
      <nav className="glass-nav">
        <div className="logo">
          <h1>LONJA<span>VERACRUZ</span></h1>
        </div>
        <button onClick={() => navigate('/login')} className="btn-accent">
          Iniciar Sesión
        </button>
      </nav>

      <header className="hero-section">
        <div className="hero-overlay">
          <div className="hero-content">
            <h2>Del Mar a tu Mesa</h2>
            <p>La frescura del océano con un solo click.</p>
            <button className="btn-hero" onClick={() => navigate('/login')}>Explorar Catálogo</button>
          </div>
        </div>
      </header>

      <section className="info-section">
        <h2 className="section-title">¿Por qué nosotros?</h2>
        <div className="features-grid">
          <div className="feature-card">
            <span className="feature-icon">🌊</span>
            <h3>Frescura Total</h3>
            <p>Directo de las costas veracruzanas a tu negocio cada mañana.</p>
          </div>
          <div className="feature-card">
            <span className="feature-icon">🚀</span>
            <h3>Envío Rápido</h3>
            <p>Logística optimizada para mantener la cadena de frío intacta.</p>
          </div>
          <div className="feature-card">
            <span className="feature-icon">🤝</span>
            <h3>Sin Intermediarios</h3>
            <p>Conectamos pescadores con compradores para un precio justo.</p>
          </div>
        </div>
      </section>
      
      <section className="about-section">
        <div className="about-content">
          <h2>Nuestra Historia</h2>
          <p>
            Más de 30 años navegando las aguas del Golfo. Lo que empezó como una lancha familiar, 
            hoy es la plataforma digital líder en distribución de mariscos.
          </p>
        </div>
      </section>

      <section className="products-section">
        <h2 className="section-title">Favoritos del Mes</h2>
        <div className="products-grid">
          {productosDestacados.map((prod) => (
            <div key={prod.id} className="product-card">
              <div className="card-image">
                 {/* Placeholder para que no rompa si no hay imagen real */}
                 <img src={prod.img} alt={prod.nombre} onError={(e) => e.target.src='https://via.placeholder.com/300'} />
              </div>
              <div className="card-details">
                <h3>{prod.nombre}</h3>
                <p>{prod.desc}</p>
                <div className="price-tag">{prod.precio}</div>
              </div>
            </div>
          ))}
        </div>
        <button onClick={() => navigate('/login')} className="btn-outline">Ver todo el menú →</button>
      </section>

      <footer className="site-footer">
        <div className="footer-content">
          <h3>Lonja de Veracruz</h3>
          <p>Proyecto Final Web 2</p>
          <div className="credits">
            <span>Hernández Nolasco Diego Humberto</span> | 
            <span>Ortega Enriquez Alejandro</span>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;
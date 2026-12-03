import { Link } from 'react-router-dom';
import Newsletter from './Newsletter';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer" role="contentinfo">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-col">
            <h4 className="footer-col-title">tng_shops</h4>
            <p className="footer-col-desc">Tu tienda de fragancias de confianza. Perfumes originales con los mejores precios.</p>
          </div>
          <nav className="footer-col" aria-label="Tienda">
            <h4 className="footer-col-title">Tienda</h4>
            <Link to="/tienda" className="footer-link" aria-label="Ver todos los productos">Todos los productos</Link>
            <Link to="/categoria/hombre" className="footer-link" aria-label="Perfumes para hombre">Hombre</Link>
            <Link to="/categoria/mujer" className="footer-link" aria-label="Perfumes para mujer">Mujer</Link>
            <Link to="/categoria/unisex" className="footer-link" aria-label="Perfumes unisex">Unisex</Link>
          </nav>
          <nav className="footer-col" aria-label="Servicios">
            <h4 className="footer-col-title">Servicios</h4>
            <Link to="/servicios" className="footer-link" aria-label="Tarjeta regalo">Tarjeta regalo</Link>
            <Link to="/servicios" className="footer-link" aria-label="Click and Collect">Click & Collect</Link>
            <Link to="/fidelidad" className="footer-link" aria-label="Programa de fidelidad">Programa de puntos</Link>
          </nav>
          <nav className="footer-col" aria-label="Ayuda">
            <h4 className="footer-col-title">Ayuda</h4>
            <Link to="/nosotros" className="footer-link" aria-label="Sobre nosotros">Sobre nosotros</Link>
            <Link to="/contacto" className="footer-link" aria-label="Contactar con nosotros">Contacto</Link>
            <Link to="/servicios" className="footer-link" aria-label="Preguntas frecuentes">Preguntas frecuentes</Link>
            <Link to="/blog" className="footer-link" aria-label="Blog de perfumes">Blog</Link>
          </nav>
        </div>
        <Newsletter variant="bar" />
        <div className="footer-bottom">
          <p>&copy; {year} tng_shops. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  );
}

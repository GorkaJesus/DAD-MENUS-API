import { Link, useLocation } from 'react-router-dom';
import './NavBar.css';

// Componente de barra de navegación con enlaces
function NavBar() {
  // Obtener la ruta actual para resaltar el enlace activo
  const location = useLocation();
  const rutaActual = location.pathname;

  return (
    <nav className="navigation">
      {/* Enlace a la página de postres (página de inicio) */}
      <Link 
        to="/" 
        className={`nav-button ${rutaActual === '/' ? 'active' : ''}`}
      >
        <span className="button-icon">🍰</span>
        <span className="button-text">POSTRES</span>
      </Link>

      {/* Enlace a la página de platos principales */}
      <Link 
        to="/platos" 
        className={`nav-button ${rutaActual === '/platos' ? 'active' : ''}`}
      >
        <span className="button-icon">🍽️</span>
        <span className="button-text">PLATOS</span>
      </Link>
    </nav>
  );
}

export default NavBar;
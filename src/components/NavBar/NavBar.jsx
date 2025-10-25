import { Link, useLocation } from 'react-router-dom';
import './NavBar.css';

function NavBar() {
  const location = useLocation();
  
  return (
    <nav className="navigation">
      <Link 
        to="/" 
        className={`nav-button ${location.pathname === '/' ? 'active' : ''}`}
      >
        POSTRES
      </Link>

      <Link 
        to="/platos" 
        className={`nav-button ${location.pathname === '/platos' ? 'active' : ''}`}
      >
        PLATOS
      </Link>
    </nav>
  );
}

export default NavBar;
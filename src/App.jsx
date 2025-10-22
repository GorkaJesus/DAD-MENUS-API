import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { useState, useEffect } from 'react';
import './App.css';
import MenuList from './components/MenuList/MenuList';
import Notification from './components/MenuItem/Notification';
import NavBar from './components/NavBar/NavBar';

// Componente principal que envuelve toda la aplicación con Router
function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}

// Componente que contiene la lógica principal de la aplicación
function AppContent() {
  // Estado para manejar las notificaciones del sistema
  const [notificacion, setNotificacion] = useState({ 
    visible: false, 
    mensaje: '', 
    tipo: 'success' 
  });

  // Obtener la ruta actual para determinar la categoría activa
  const location = useLocation();
  const categoriaActiva = location.pathname === '/platos' ? 'Seafood' : 'Dessert';

  // Efecto para asegurar que la aplicación ocupe toda la pantalla
  useEffect(() => {
    const ensureFullscreen = () => {
      document.documentElement.style.height = '100%';
      document.body.style.height = '100%';
      document.documentElement.style.width = '100%';
      document.body.style.width = '100%';
    };

    // Ejecutar al montar el componente
    ensureFullscreen();
    
    // Agregar event listeners para redimensionamiento
    window.addEventListener('resize', ensureFullscreen);
    window.addEventListener('load', ensureFullscreen);

    // Cleanup: remover event listeners al desmontar
    return () => {
      window.removeEventListener('resize', ensureFullscreen);
      window.removeEventListener('load', ensureFullscreen);
    };
  }, []);

  // Función para mostrar notificaciones temporales
  const mostrarNotificacion = (mensaje, tipo = 'success') => {
    setNotificacion({ visible: true, mensaje, tipo });
    
    // Ocultar automáticamente después de 2 segundos
    setTimeout(() => {
      setNotificacion({ ...notificacion, visible: false });
    }, 2000);
  };

  return (
    <div className="App">
      {/* Encabezado de la aplicación con navegación */}
      <header className="app-header">
        <div className="header-content">
          <div className="logo">
            <h1>RESTAURANTE DELICIOSO</h1>
            <p>Sabores que inspiran</p>
          </div>
        </div>

        {/* Barra de navegación con enlaces */}
        <NavBar categoriaActiva={categoriaActiva} />
      </header>

      {/* Contenido principal que cambia según la ruta */}
      <main className="main-content">
        <Routes>
          {/* Ruta para la página de postres (página de inicio) */}
          <Route 
            path="/" 
            element={
              <MenuList 
                categoria="Dessert" 
                onAgregarPlato={mostrarNotificacion}
              />
            } 
          />
          
          {/* Ruta para la página de platos principales */}
          <Route 
            path="/platos" 
            element={
              <MenuList 
                categoria="Seafood" 
                onAgregarPlato={mostrarNotificacion}
              />
            } 
          />
        </Routes>
      </main>

      {/* Componente de notificación que aparece al agregar platos */}
      <Notification
        mensaje={notificacion.mensaje}
        visible={notificacion.visible}
        tipo={notificacion.tipo}
      />
    </div>
  );
}

export default App;
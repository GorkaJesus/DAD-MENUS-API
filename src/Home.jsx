import { useState } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import MenuList from './components/MenuList/MenuList';
import NavBar from './components/NavBar/NavBar';
import Notification from './components/MenuItem/Notification';
import './Home.css';

function Home() {
  const [notificacion, setNotificacion] = useState({
    visible: false,
    mensaje: '',
    tipo: 'exito'
  });

  const location = useLocation();

  const mostrarNotificacion = (mensaje, tipo = 'exito') => {
    setNotificacion({ visible: true, mensaje, tipo });
    
    setTimeout(() => {
      setNotificacion({ visible: false, mensaje: '', tipo: 'exito' });
    }, 2000);
  };

  // Determinar la categoría basada en la ruta actual
  const getCategoriaActual = () => {
    return location.pathname === '/platos' ? 'Seafood' : 'Dessert';
  };

  return (
    <div className="app">
      <header className="app-header">
        <div className="header-content">
          <h1>RESTAURANTE DELICIOSO</h1>
          <p>Los mejores platos de la ciudad</p>
        </div>
        
        <NavBar />
      </header>

      <main className="main-content">
        {/* Mostrar el MenuList directamente basado en la ruta actual */}
        <MenuList 
          categoria={getCategoriaActual()} 
          onAgregarPlato={mostrarNotificacion} 
        />
      </main>

      <Notification
        mensaje={notificacion.mensaje}
        visible={notificacion.visible}
        tipo={notificacion.tipo}
      />
    </div>
  );
}

export default Home;
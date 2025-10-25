import { useState, useEffect } from 'react';
import MenuItem from '../MenuItem/MenuItem';
import './MenuList.css';

function MenuList({ categoria, onAgregarPlato }) {
  const [menus, setMenus] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);

  // Debug: ver qué categoría está recibiendo
  console.log('MenuList recibió la categoría:', categoria);

  useEffect(() => {
    const cargarMenus = async () => {
      try {
        setCargando(true);
        setError(null);
        
        let url = '';
        if (categoria === 'Dessert') {
          url = 'https://www.themealdb.com/api/json/v1/1/filter.php?c=Dessert';
          console.log('Cargando POSTRES desde:', url);
        } else if (categoria === 'Seafood') {
          url = 'https://www.themealdb.com/api/json/v1/1/filter.php?c=Seafood';
          console.log('Cargando PLATOS desde:', url);
        } else {
          url = 'https://www.themealdb.com/api/json/v1/1/filter.php?c=Seafood';
          console.log('Categoría desconocida, usando Seafood por defecto');
        }
        
        const respuesta = await fetch(url);
        
        if (!respuesta.ok) {
          throw new Error('Error al cargar los datos de la API');
        }
        
        const datos = await respuesta.json();
        console.log('Datos recibidos de la API:', datos);
        
        if (!datos.meals || datos.meals.length === 0) {
          throw new Error('No se encontraron platos en esta categoría');
        }
        
        const menusConPrecio = datos.meals.map(plato => {
          const precio = Math.floor(Math.random() * 25) + 10;
          return {
            ...plato,
            precio: precio,
            categoria: categoria
          };
        });
        
        setMenus(menusConPrecio);
        console.log('Menús procesados:', menusConPrecio.length);
        
      } catch (err) {
        console.error('Error al cargar menús:', err);
        setError(err.message);
      } finally {
        setCargando(false);
      }
    };

    cargarMenus();
  }, [categoria]);

  const manejarAgregarPlato = (plato) => {
    onAgregarPlato(`Agregado: ${plato.strMeal} - ${plato.precio}€`);
  };

  if (cargando) {
    return (
      <div className="cargando-container">
        <div className="spinner"></div>
        <h2>Cargando {categoria === 'Dessert' ? 'postres' : 'platos'}...</h2>
      </div>
    );
  }

  if (error) {
    return (
      <div className="error-container">
        <h2>Error al cargar el menú</h2>
        <p>{error}</p>
        <button onClick={() => window.location.reload()} className="boton-reintentar">
          Reintentar
        </button>
      </div>
    );
  }

  return (
    <div className="menu-list-container">
      <div className="menu-header">
        <h1>{categoria === 'Dessert' ? 'POSTRES' : 'PLATOS DE MARISCOS'}</h1>
        <p>{menus.length} platos disponibles</p>
      </div>
      
      <div className="menu-grid">
        {menus.map(plato => (
          <MenuItem 
            key={plato.idMeal}
            plato={plato}
            onAgregar={() => manejarAgregarPlato(plato)}
          />
        ))}
      </div>
    </div>
  );
}

export default MenuList;
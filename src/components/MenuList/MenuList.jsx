import { useEffect, useState } from 'react';
import { obtenerMenus } from '../../api/api';
import MenuItem from '../MenuItem/MenuItem';
import './MenuList.css';

// Componente principal que muestra la lista de menús según la categoría seleccionada
export default function MenuList({ categoria, onAgregarPlato }) {
  // Estado para almacenar la lista de menús
  const [menus, setMenus] = useState([]);
  
  // Estado para controlar la carga de datos
  const [isLoading, setIsLoading] = useState(true);
  
  // Estado para manejar errores en la carga
  const [error, setError] = useState(null);

  // Efecto que se ejecuta cuando cambia la categoría
  useEffect(() => {
    // Función asíncrona para cargar los datos de la API
    async function cargarDatos() {
      try {
        // Iniciar estado de carga y limpiar errores previos
        setIsLoading(true);
        setError(null);
        
        // Construir la URL de la API según la categoría
        const url = `https://www.themealdb.com/api/json/v1/1/filter.php?c=${categoria}`;
        
        // Obtener datos de la API
        const datos = await obtenerMenus(url);
        
        // Descripciones predefinidas para cada categoría
        const descripciones = {
          'Dessert': 'Postre exquisito elaborado con ingredientes premium. Un deleite dulce que culmina cualquier comida perfectamente.',
          'Seafood': 'Plato principal preparado con los mejores ingredientes. Una experiencia culinaria que satisface todos los sentidos.'
        };
        
        // Enriquecer los datos con información adicional
        const datosEnriquecidos = datos.map(meal => ({
          ...meal,
          strCategory: categoria,
          // Generar precio aleatorio entre 15 y 40 euros
          precio: Math.floor(Math.random() * 25) + 15,
          descripcion: descripciones[categoria]
        }));
        
        // Actualizar el estado con los datos enriquecidos
        setMenus(datosEnriquecidos);
      } catch (err) {
        // Manejar errores en la carga de datos
        setError(err.message);
      } finally {
        // Finalizar estado de carga sin importar el resultado
        setIsLoading(false);
      }
    }

    // Llamar a la función de carga
    cargarDatos();
  }, [categoria]); // Dependencia: se ejecuta cuando cambia la categoría

  // Función para manejar la acción de agregar un plato
  const handleAgregarPlato = (plato) => {
    onAgregarPlato(`¡${plato.strMeal} añadido al carrito!`);
  };

  // Mostrar estado de carga
  if (isLoading) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
        <h2>Cargando {categoria === 'Dessert' ? 'postres' : 'platos principales'}...</h2>
        <p>Preparando una experiencia culinaria excepcional</p>
      </div>
    );
  }

  // Mostrar estado de error
  if (error) {
    return (
      <div className="error-container">
        <div className="error-icon">⚠️</div>
        <h2>Error al cargar el menú</h2>
        <p>{error}</p>
        <button onClick={() => window.location.reload()} className="retry-button">
          Reintentar
        </button>
      </div>
    );
  }

  // Renderizar la lista de menús
  return (
    <div className="menu-list-container">
      <div className="menu-header">
        <h1>{categoria === 'Dessert' ? 'POSTRES' : 'PLATOS PRINCIPALES'}</h1>
        <p>{menus.length} {menus.length === 1 ? 'especialidad' : 'especialidades'} disponibles</p>
      </div>
      
      <div className="menu-grid">
        {menus.map(menu => (
          <MenuItem 
            key={menu.idMeal} 
            meal={menu}
            onAgregar={() => handleAgregarPlato(menu)}
          />
        ))}
      </div>
    </div>
  );
}
import './MenuItem.css';

// Componente que representa una tarjeta individual de plato del menú
function MenuItem({ meal, onAgregar }) {
  
  // Manejar el clic en el botón de agregar al carrito
  const handleClickAgregar = (event) => {
    event.stopPropagation(); // Prevenir propagación del evento
    onAgregar(meal); // Llamar a la función pasada por props
  };

  return (
    <article className="menu-item">
      {/* Contenedor de la imagen con badges superpuestos */}
      <div className="image-container">
        <img 
          src={meal.strMealThumb} 
          alt={meal.strMeal}
          className="meal-image"
          loading="lazy" // Carga diferida para mejor rendimiento
        />
        
        {/* Badge que indica la categoría del plato */}
        <div className="category-badge">
          {meal.strCategory === 'Dessert' ? 'POSTRE' : 'PLATO PRINCIPAL'}
        </div>
        
        {/* Etiqueta con el precio del plato */}
        <div className="price-tag">{meal.precio}€</div>
      </div>
      
      {/* Contenido informativo del plato */}
      <div className="content">
        {/* Nombre del plato */}
        <h3 className="meal-name">{meal.strMeal}</h3>
        
        {/* Descripción del plato */}
        <p className="meal-description">
          {meal.descripcion}
        </p>
        
        {/* Botón para agregar al carrito */}
        <button 
          className="add-to-cart-btn"
          onClick={handleClickAgregar}
        >
          <span className="cart-icon">🛒</span>
          Añadir al Carrito
        </button>
      </div>
    </article>
  );
}

export default MenuItem;
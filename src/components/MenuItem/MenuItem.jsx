import './MenuItem.css';

function MenuItem({ plato, onAgregar }) {
  return (
    <div className="menu-item">
      <div className="image-container">
        <img 
          src={plato.strMealThumb} 
          alt={plato.strMeal}
          className="meal-image"
        />
        
        <div className="category-badge">
          {plato.categoria}
        </div>
        
        <div className="price-tag">{plato.precio}€</div>
      </div>
      
      <div className="content">
        <h3 className="meal-name">{plato.strMeal}</h3>
        
        <p className="meal-description">
          {plato.categoria === 'Dessert' 
            ? 'Delicioso postre casero elaborado con los mejores ingredientes' 
            : 'Plato de mariscos fresco y sabroso, perfectamente preparado'}
        </p>
        
        <button 
          className="add-to-cart-btn"
          onClick={() => onAgregar(plato)}
        >
          Agregar al Pedido
        </button>
      </div>
    </div>
  );
}

export default MenuItem;
import './Notification.css';

// Componente de notificación que aparece temporalmente
function Notification({ mensaje, visible, tipo = 'success' }) {
  // No renderizar nada si la notificación no está visible
  if (!visible) return null;

  return (
    <div className={`notification ${tipo}`}>
      <div className="notification-message">
        {/* Icono que cambia según el tipo de notificación */}
        <span className="icon">
          {tipo === 'success' ? '✅' : '❌'}
        </span>
        {/* Mensaje de la notificación */}
        {mensaje}
      </div>
    </div>
  );
}

export default Notification;
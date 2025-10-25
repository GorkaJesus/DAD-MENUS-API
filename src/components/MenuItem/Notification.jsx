import './Notification.css';

function Notification({ mensaje, visible, tipo = 'exito' }) {
  if (!visible) return null;

  return (
    <div className={`notification ${tipo}`}>
      <div className="notification-content">
        {mensaje}
      </div>
    </div>
  );
}

export default Notification;
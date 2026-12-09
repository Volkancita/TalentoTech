import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import styles from '../AuthForm.module.css';

function Perfil() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [error, setError] = useState('');
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  const handleLogout = async () => {
    setError('');
    setIsLoggingOut(true);

    try {
      await logout();
      navigate('/');
    } catch (logoutError) {
      console.error('Error al cerrar sesión:', logoutError);
      setError('No se pudo cerrar sesión. Inténtalo nuevamente.');
    } finally {
      setIsLoggingOut(false);
    }
  };

  return (
    <section className={styles.container}>
      <div className={styles.form}>
        <h2>Mi Perfil</h2>
        <p>¡Hola de nuevo, {user.email}!</p>
        <p>Tu rol: {user.rol}</p>
        {error && <p className={styles.error} role="alert">{error}</p>}
        <button
          className={styles.submit}
          type="button"
          onClick={handleLogout}
          disabled={isLoggingOut}
        >
          {isLoggingOut ? 'Cerrando sesión...' : 'Cerrar sesión'}
        </button>
      </div>
    </section>
  );
}

export default Perfil;

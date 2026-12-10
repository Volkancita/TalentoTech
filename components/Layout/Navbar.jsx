import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faCartShopping,
  faRightFromBracket,
  faRightToBracket,
} from '@fortawesome/free-solid-svg-icons';
import styles from './Navbar.module.css';

function Navbar() {
  const { getCartQuantity } = useCart();
  const { user, loading, logout } = useAuth();
  const totalItems = getCartQuantity();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await logout();
      navigate('/');
    } catch (error) {
      console.error('Error al cerrar sesión:', error);
    }
  };

  return (
    <>
      <nav className={styles.nav} aria-label="Navegación principal">
        <Link to="/">Inicio</Link>
        <Link to="/productos">Productos</Link>
        <Link to="/nosotros">Nosotros</Link>
        {!loading && user && <Link to="/perfil">Perfil</Link>}
        {!loading && user?.rol === 'admin' && (
          <Link to="/admin/cupones">Cupones</Link>
        )}
        <a href="#contacto">Contacto</a>
      </nav>
      <nav className={styles.sideNav} aria-label="Acceso rápido">
        {!loading && (user ? (
          <>
            <span className={styles.greeting}>¡Hola, {user.email}!</span>
            {user.rol === 'admin' && (
              <Link to="/gestion">Gestionar productos</Link>
            )}
            <button
              className={styles.sideNavButton}
              type="button"
              onClick={handleLogout}
            >
              <FontAwesomeIcon icon={faRightFromBracket} aria-hidden="true" />
              Cerrar sesión
            </button>
          </>
        ) : (
          <>
            <Link to="/login" aria-label="Iniciar sesión">
              <FontAwesomeIcon icon={faRightToBracket} aria-hidden="true" />
              Login
            </Link>
            <Link to="/registro">Registrate</Link>
          </>
        ))}
        <Link to="/carrito" aria-label={`Carrito${totalItems > 0 ? `, ${totalItems} productos` : ''}`}>
          <FontAwesomeIcon icon={faCartShopping} aria-hidden="true" />
          {totalItems > 0 && <span>{totalItems}</span>}
        </Link>
      </nav>
    </>
  );
}

export default Navbar;
import { Link } from 'react-router-dom';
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

  const handleLogout = async () => {
    try {
      await logout();
    } catch (error) {
      console.error('Error al cerrar sesión:', error);
    }
  };

  return (
    <>
      <nav className={styles.nav} aria-label="Navegación principal">
        <Link to="/">Inicio</Link>
        <Link to="/productos">Productos</Link>
        <Link to="/gestion">Gestión</Link>
        <a href="#contacto">Contacto</a>
      </nav>
      <nav className={styles.sideNav} aria-label="Acceso rápido">
        {!loading && !user && (
          <Link to="/login" aria-label="Iniciar sesión">
            <FontAwesomeIcon icon={faRightToBracket} aria-hidden="true" />
          </Link>
        )}
        {!loading && user && (
          <button
            className={styles.sideNavButton}
            type="button"
            aria-label="Cerrar sesión"
            onClick={handleLogout}
          >
            <FontAwesomeIcon icon={faRightFromBracket} aria-hidden="true" />
          </button>
        )}
        <Link to="/carrito" aria-label={`Carrito${totalItems > 0 ? `, ${totalItems} productos` : ''}`}>
          <FontAwesomeIcon icon={faCartShopping} aria-hidden="true" />
          {totalItems > 0 && <span>{totalItems}</span>}
        </Link>
      </nav>
    </>
  );
}

export default Navbar;
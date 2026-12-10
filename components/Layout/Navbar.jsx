import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCartShopping } from '@fortawesome/free-solid-svg-icons';
import styles from './Navbar.module.css';

function Navbar() {
  const { getCartQuantity } = useCart();
  const { user, loading } = useAuth();
  const totalItems = getCartQuantity();

  return (
    <>
      <nav className={styles.nav} aria-label="Navegación principal">
        <Link to="/">Inicio</Link>
        <Link to="/productos">Productos</Link>
        <Link to="/nosotros">Nosotros</Link>
        {!loading && user && <Link to="/perfil">Perfil</Link>}
        {!loading && !user && <Link to="/login">Login</Link>}
        {!loading && user?.rol === 'admin' && (
          <Link to="/admin/cupones">Cupones</Link>
        )}
        {!loading && user?.rol === 'admin' && (
          <Link to="/gestion">Gestionar productos</Link>
        )}
      </nav>
      <nav className={styles.sideNav} aria-label="Acceso rápido">
        <Link to="/carrito" aria-label={`Carrito${totalItems > 0 ? `, ${totalItems} productos` : ''}`}>
          <FontAwesomeIcon icon={faCartShopping} aria-hidden="true" />
          {totalItems > 0 && <span>{totalItems}</span>}
        </Link>
      </nav>
    </>
  );
}

export default Navbar;
import styles from './Header.module.css';
import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';

function Header() {
  const { getCartQuantity } = useCart();
  const totalItems = getCartQuantity();

  return (
    <header className={styles.header}>
      <h1>Mi E-commerce</h1>
      <nav className={styles.nav} aria-label="Navegación principal">
        <Link to="/">Inicio</Link>
        <Link to="/productos">Productos</Link>
        <Link to="/gestion">Gestión</Link>
        <a href="#contacto">Contacto</a>
      </nav>
      <nav className={styles.sideNav} aria-label="Acceso rápido">
        <Link to="/login">Ingresar</Link>
        <Link to="/carrito">
          Carrito 🛒 {totalItems > 0 && <span>{totalItems}</span>}
        </Link>
      </nav>
    </header>
  );
}

export default Header;
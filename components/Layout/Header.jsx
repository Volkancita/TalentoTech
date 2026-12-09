import styles from './Header.module.css';
import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';

function Header() {
  const { getCartQuantity } = useCart();
  const totalItems = getCartQuantity();

  return (
    <header className={styles.header}>
      <h1>Mi E-commerce</h1>
      <nav className={styles.nav}>
        <Link to="/">Inicio</Link>
        <Link to="/productos">Productos</Link>
        <Link to="/productos-nacionales">Productos Nacionales</Link>
        <Link to="/gestion">Gestión</Link>
        <a href="#contacto">Contacto</a>
        <Link to="/carrito">
          Carrito 🛒 {totalItems > 0 && <span>{totalItems}</span>}
        </Link>
      </nav>
    </header>
  );
}

export default Header;
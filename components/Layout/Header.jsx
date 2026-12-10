import styles from './Header.module.css';
import Navbar from './Navbar';

function Header() {
  return (
    <header className={styles.header}>
      <h1>Rilakkuma Store</h1>
      <Navbar />
    </header>
  );
}

export default Header;
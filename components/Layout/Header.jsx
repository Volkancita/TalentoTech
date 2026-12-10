import styles from './Header.module.css';
import Navbar from './Navbar';

function Header() {
  return (
    <header className={styles.header}>
      <h1 className={styles.brand}>
        <img
          className={styles.logo}
          src="/favicon.png"
          alt=""
          width="48"
          height="48"
        />
        Rilakkuma Store
      </h1>
      <Navbar />
    </header>
  );
}

export default Header;
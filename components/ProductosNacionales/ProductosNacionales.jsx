import { useEffect, useState } from 'react';
import { collection, getDocs } from 'firebase/firestore';
import { Link } from 'react-router-dom';
import { db } from '../../firebase/config';
import styles from './ProductosNacionales.module.css';

export function ProductosNacionales() {
  const [productos, setProductos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let activo = true;

    async function cargarProductos() {
      try {
        const productosDB = collection(db, 'Productos nacionales');
        const respuesta = await getDocs(productosDB);

        if (activo) {
          setProductos(
            respuesta.docs.map((doc) => ({ ...doc.data(), id: doc.id })),
          );
        }
      } catch (err) {
        if (activo) {
          setError(err.message);
        }
      } finally {
        if (activo) {
          setCargando(false);
        }
      }
    }

    cargarProductos();

    return () => {
      activo = false;
    };
  }, []);

  return (
    <section className={styles.container}>
      <h1 className={styles.titulo}>Productos Nacionales</h1>

      {cargando && <p className={styles.estado}>Cargando productos...</p>}
      {error && <p className={styles.error}>No se pudieron cargar los productos: {error}</p>}

      {!cargando && !error && productos.length === 0 && (
        <p className={styles.estado}>Todavía no hay productos nacionales cargados.</p>
      )}

      {!cargando && !error && productos.length > 0 && (
        <div className={styles.lista}>
          {productos.map((producto) => (
            <article className={styles.producto} key={producto.id}>
              {producto.imagen && (
                <img
                  className={styles.imagen}
                  src={producto.imagen}
                  alt={producto.nombre || 'Producto'}
                />
              )}
              <h2 className={styles.nombre}>{producto.nombre}</h2>
              <p>Categoría: {producto.categoria}</p>
              <p>Precio: ${producto.precio}</p>
              <p>Stock: {producto.stock} unidades</p>
              <Link
                className={styles.enlaceDetalle}
                to={`/productos-nacionales/${producto.id}`}
              >
                Ver detalle
              </Link>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}

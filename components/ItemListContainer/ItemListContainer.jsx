import { useState, useEffect } from 'react';
import { collection, getDocs, limit, query, where } from 'firebase/firestore';
import { db } from '../../firebase/config';
import { ItemList } from '../ItemList/ItemList';
import styles from './ItemListContainer.module.css';

export function ItemListContainer({ Mensaje, soloOfertas = false }) {
  const [productos, setProductos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let activo = true;

    async function cargarProductos() {
      setCargando(true);
      setError(null);

      try {
        const productosRef = collection(db, 'Productos nacionales');
        const consulta = soloOfertas
          ? query(productosRef, where('oferta', '==', true), limit(3))
          : query(productosRef);
        const respuesta = await getDocs(consulta);

        if (activo) {
          setProductos(
            respuesta.docs.map((doc) => ({ ...doc.data(), id: doc.id })),
          );
        }
      } catch (err) {
        if (activo) {
          setError(
            err instanceof Error
              ? err.message
              : 'No se pudieron cargar los productos',
          );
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
  }, [soloOfertas]);

  if (cargando) {
    return (
      <p className={styles.estado} role="status" aria-live="polite">
        Cargando productos, por favor espere...
      </p>
    );
  }

  if (error) {
    return (
      <p className={styles.error} role="alert">
        No se pudieron cargar los productos: {error}
      </p>
    );
  }

  if (productos.length === 0) {
    return (
      <div>
        <h2 className={styles.subtitulo}>{Mensaje}</h2>
        <p className={styles.estado} role="status">
          {soloOfertas
            ? 'No hay productos en oferta disponibles.'
            : 'No hay productos disponibles.'}
        </p>
      </div>
    );
  }

  return (
    <div>
      <h2 className={styles.subtitulo}>{Mensaje}</h2>
      <div className={styles.productos}>
        <ItemList productos={productos} />
      </div>
    </div>
  );
}
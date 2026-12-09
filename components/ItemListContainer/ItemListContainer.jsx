import { useState, useEffect } from 'react';
import { collection, getDocs, limit, query } from 'firebase/firestore';
import { db } from '../../firebase/config';
import { ItemList } from '../ItemList/ItemList';
import styles from './ItemListContainer.module.css';

export function ItemListContainer({ Mensaje }) {
  const [productos, setProductos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let activo = true;

    async function cargarDestacados() {
      try {
        const productosRef = collection(db, 'Productos nacionales');
        const consulta = query(productosRef, limit(3));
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
              : 'No se pudieron cargar los productos destacados',
          );
        }
      } finally {
        if (activo) {
          setCargando(false);
        }
      }
    }

    cargarDestacados();

    return () => {
      activo = false;
    };
  }, []);

  if (cargando) {
    return <p style={{ textAlign: 'center', padding: '40px', fontSize: '18px' }}>Cargando productos, por favor espere...</p>;
  }

  if (error) {
    return <p style={{ textAlign: 'center', color: 'red', padding: '40px' }}>Error: {error}</p>;
  }

  if (productos.length === 0) {
    return (
      <div>
        <h2 className={styles.subtitulo}>{Mensaje}</h2>
        <p style={{ textAlign: 'center', padding: '20px' }}>
          No hay productos nacionales disponibles.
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
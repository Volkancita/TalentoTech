import { useEffect, useState } from 'react';
import { doc, getDoc } from 'firebase/firestore';
import { Link, useParams } from 'react-router-dom';
import { db } from '../../firebase/config';
import { getPrecioFinal } from '../../utils/productos';
import styles from './ProductosNacionales.module.css';

export function ProductosNacionalesDetalle() {
  const [producto, setProducto] = useState(null);
  const [cargando, setCargando] = useState(true);
  const [noEncontrado, setNoEncontrado] = useState(false);
  const [error, setError] = useState(null);
  const { id } = useParams();

  useEffect(() => {
    let activo = true;

    async function cargarProducto() {
      setCargando(true);
      setProducto(null);
      setNoEncontrado(false);
      setError(null);

      try {
        const respuesta = await getDoc(doc(db, 'Productos nacionales', id));

        if (activo) {
          if (respuesta.exists()) {
            setProducto({ ...respuesta.data(), id: respuesta.id });
          } else {
            setNoEncontrado(true);
          }
        }
      } catch (err) {
        if (activo) {
          setError(err instanceof Error ? err.message : 'Error desconocido');
        }
      } finally {
        if (activo) {
          setCargando(false);
        }
      }
    }

    cargarProducto();

    return () => {
      activo = false;
    };
  }, [id]);

  const imagen = producto?.imagen || producto?.urlImagen;

  return (
    <section className={styles.detalle}>
      {cargando && <p className={styles.estado}>Cargando producto...</p>}
      {error && <p className={styles.error}>No se pudo cargar el producto: {error}</p>}
      {noEncontrado && <p className={styles.estado}>No se encontró el producto.</p>}

      {producto && (
        <>
          {imagen && (
            <img
              className={styles.imagenDetalle}
              src={imagen}
              alt={producto.nombre || 'Producto'}
            />
          )}
          <h1>{producto.nombre || 'Producto sin nombre'}</h1>
          {producto.categoria && <p>Categoría: {producto.categoria}</p>}
          {producto.descripcion && <p>{producto.descripcion}</p>}
          {Number(producto.descuentoPorcentaje) > 0 ? (
            <>
              <p>
                Precio regular: <del>${producto.precio}</del>
              </p>
              <p>
                Precio con descuento ({producto.descuentoPorcentaje}%): $
                {getPrecioFinal(producto.precio, producto.descuentoPorcentaje)}
              </p>
            </>
          ) : (
            <p>Precio: ${producto.precio}</p>
          )}
          <p>Stock: {producto.stock} unidades</p>
        </>
      )}

      <Link className={styles.volver} to="/productos">
        Volver a productos
      </Link>
    </section>
  );
}

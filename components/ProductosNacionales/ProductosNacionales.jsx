import { useEffect, useState } from 'react';
import { collection, getDocs } from 'firebase/firestore';
import { Link } from 'react-router-dom';
import { db } from '../../firebase/config';
import { useCart } from '../../context/CartContext';
import styles from './ProductosNacionales.module.css';

export function ProductosNacionales() {
  const { addToCart, getCantidadActual } = useCart();
  const [productos, setProductos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);
  const [cantidades, setCantidades] = useState({});

  const cambiarCantidad = (id, stockDisponible, cambio) => {
    setCantidades((cantidadesActuales) => {
      const cantidadActual = cantidadesActuales[id] || 1;
      const cantidadNueva = Math.min(
        stockDisponible,
        Math.max(1, cantidadActual + cambio),
      );

      return { ...cantidadesActuales, [id]: cantidadNueva };
    });
  };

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
      <h1 className={styles.titulo}>Productos</h1>

      {cargando && <p className={styles.estado}>Cargando productos...</p>}
      {error && <p className={styles.error}>No se pudieron cargar los productos: {error}</p>}

      {!cargando && !error && productos.length === 0 && (
        <p className={styles.estado}>Todavía no hay productos nacionales cargados.</p>
      )}

      {!cargando && !error && productos.length > 0 && (
        <div className={styles.lista}>
          {productos.map((producto) => {
            const stock = Number(producto.stock) || 0;
            const cantidadEnCarrito = getCantidadActual(producto.id);
            const stockDisponible = Math.max(0, stock - cantidadEnCarrito);
            const cantidad = cantidades[producto.id] || 1;
            const sinStockDisponible = stockDisponible <= 0;

            return (
              <article className={styles.producto} key={producto.id}>
                {producto.imagen && (
                  <img
                    className={styles.imagen}
                    src={producto.imagen}
                    alt={producto.nombre || 'Producto'}
                  />
                )}
                <h2 className={styles.nombre}>{producto.nombre}</h2>
                {producto.categoria && (
                  <p className={styles.categoria}>{producto.categoria}</p>
                )}
                <p className={styles.precio}>Precio: ${producto.precio}</p>
                <p className={styles.stock}>Stock disponible: {producto.stock}</p>
                <p className={styles.carrito}>En el carrito: {cantidadEnCarrito}</p>
                <div className={styles.acciones}>
                  <Link
                    className={styles.enlaceDetalle}
                    to={`/productos/${producto.id}`}
                  >
                    Ver detalle
                  </Link>
                  <div className={styles.cantidad}>
                    <button
                      className={styles.botonCantidad}
                      type="button"
                      disabled={cantidad <= 1}
                      onClick={() =>
                        cambiarCantidad(producto.id, stockDisponible, -1)
                      }
                      aria-label={`Quitar una unidad de ${producto.nombre}`}
                    >
                      -
                    </button>
                    <span className={styles.numeroCantidad}>{cantidad}</span>
                    <button
                      className={styles.botonCantidad}
                      type="button"
                      disabled={cantidad >= stockDisponible}
                      onClick={() =>
                        cambiarCantidad(producto.id, stockDisponible, 1)
                      }
                      aria-label={`Agregar una unidad de ${producto.nombre}`}
                    >
                      +
                    </button>
                  </div>
                  <button
                    className={styles.botonCarrito}
                    type="button"
                    disabled={sinStockDisponible}
                    onClick={() => {
                      const cantidadAAgregar = Math.min(cantidad, stockDisponible);
                      addToCart(
                        { ...producto, precio: Number(producto.precio), stock },
                        cantidadAAgregar,
                      );
                      setCantidades((cantidadesActuales) => ({
                        ...cantidadesActuales,
                        [producto.id]: 1,
                      }));
                    }}
                  >
                    {sinStockDisponible ? 'Stock agotado' : 'Agregar al carrito'}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}

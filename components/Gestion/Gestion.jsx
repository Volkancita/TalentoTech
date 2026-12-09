import { useEffect, useState } from 'react';
import { collection, deleteDoc, doc, getDocs } from 'firebase/firestore';
import { db } from '../../firebase/config';
import { FormularioContainer } from '../FormularioContainer/FormularioContainer';
import { getPrecioFinal } from '../../utils/productos';
import styles from './Gestion.module.css';

export function Gestion() {
  const [productos, setProductos] = useState([]);
  const [productoEditando, setProductoEditando] = useState(null);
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
            respuesta.docs.map((documento) => ({
              ...documento.data(),
              id: documento.id,
            })),
          );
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

    cargarProductos();

    return () => {
      activo = false;
    };
  }, []);

  const handleDelete = async (id) => {
    const confirmacion = window.confirm(
      '¿Está seguro de que desea eliminar este producto?',
    );

    if (!confirmacion) {
      return;
    }

    try {
      await deleteDoc(doc(db, 'Productos nacionales', id));
      setProductos((productosActuales) =>
        productosActuales.filter((producto) => producto.id !== id),
      );
      alert('Producto eliminado.');
    } catch (err) {
      console.error('No se pudo eliminar el producto:', err);
      alert('No se pudo eliminar el producto. Inténtalo de nuevo.');
    }
  };

  const handleEdicionGuardada = (productoActualizado) => {
    setProductos((productosActuales) =>
      productosActuales.map((producto) =>
        producto.id === productoActualizado.id ? productoActualizado : producto,
      ),
    );
    setProductoEditando(null);
  };

  const handleProductoCreado = (productoNuevo) => {
    setProductos((productosActuales) => [...productosActuales, productoNuevo]);
  };

  return (
    <section className={styles.container}>
      <h1 className={styles.titulo}>Gestión de Productos</h1>
      <FormularioContainer
        key={productoEditando?.id ?? 'nuevo'}
        productoEditando={productoEditando}
        onEdicionGuardada={handleEdicionGuardada}
        onProductoCreado={handleProductoCreado}
        onCancelarEdicion={() => setProductoEditando(null)}
      />

      <hr className={styles.separador} />
      <h2 className={styles.subtitulo}>Lista de Productos</h2>

      {cargando && <p>Cargando productos...</p>}
      {error && (
        <p className={styles.error}>
          No se pudieron cargar los productos: {error}
        </p>
      )}
      {!cargando && !error && productos.length === 0 && (
        <p>Todavía no hay productos cargados.</p>
      )}

      {!error && productos.length > 0 && (
        <ul className={styles.lista}>
          {productos.map((producto) => (
            <li className={styles.producto} key={producto.id}>
              <strong>{producto.nombre || 'Producto sin nombre'}</strong>
              {Number(producto.descuentoPorcentaje) > 0 ? (
                <>
                  <span>
                    Precio original: <del>${producto.precio}</del>
                  </span>
                  <span>
                    Precio con descuento: $
                    {getPrecioFinal(
                      producto.precio,
                      producto.descuentoPorcentaje,
                    )}
                  </span>
                </>
              ) : (
                <span>Precio: ${producto.precio}</span>
              )}
              <span>Descuento: {producto.descuentoPorcentaje ?? 0}%</span>
              <span>Categoría: {producto.categoria || 'Sin categoría'}</span>
              <span>Stock: {producto.stock ?? 0} unidades</span>
              <button
                className={styles.botonEditar}
                onClick={() => setProductoEditando(producto)}
              >
                Editar
              </button>
              <button
                className={styles.botonEliminar}
                onClick={() => handleDelete(producto.id)}
              >
                Eliminar
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

export default Gestion;

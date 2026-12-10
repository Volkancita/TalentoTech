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
        <div className={styles.tablaContenedor}>
          <table className={styles.tabla}>
            <thead>
              <tr>
                <th scope="col">Producto</th>
                <th scope="col">Categoría</th>
                <th scope="col">Precio</th>
                <th scope="col">Descuento</th>
                <th scope="col">Stock</th>
                <th scope="col">Acciones</th>
              </tr>
            </thead>
            <tbody>
              {productos.map((producto) => (
                <tr key={producto.id}>
                  <th scope="row">{producto.nombre || 'Producto sin nombre'}</th>
                  <td>{producto.categoria || 'Sin categoría'}</td>
                  <td>
                    {Number(producto.descuentoPorcentaje) > 0 ? (
                      <span className={styles.precio}>
                        <del>${producto.precio}</del>
                        <strong>
                          $
                          {getPrecioFinal(
                            producto.precio,
                            producto.descuentoPorcentaje,
                          )}
                        </strong>
                      </span>
                    ) : (
                      `$${producto.precio}`
                    )}
                  </td>
                  <td>{producto.descuentoPorcentaje ?? 0}%</td>
                  <td>{producto.stock ?? 0}</td>
                  <td>
                    <div className={styles.acciones}>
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
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}

export default Gestion;

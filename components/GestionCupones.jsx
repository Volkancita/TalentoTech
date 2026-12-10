import { useEffect, useState } from 'react';
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDocs,
  onSnapshot,
} from 'firebase/firestore';
import { db } from '../firebase/config';
import styles from './GestionCupones.module.css';

function GestionCupones() {
  const [cupones, setCupones] = useState([]);
  const [productos, setProductos] = useState([]);
  const [codigo, setCodigo] = useState('');
  const [porcentaje, setPorcentaje] = useState('');
  const [productosIds, setProductosIds] = useState([]);
  const [aplicarEnOferta, setAplicarEnOferta] = useState(false);
  const [cargando, setCargando] = useState(true);
  const [cargandoProductos, setCargandoProductos] = useState(true);
  const [guardando, setGuardando] = useState(false);
  const [eliminandoId, setEliminandoId] = useState(null);
  const [errorLectura, setErrorLectura] = useState('');
  const [errorProductos, setErrorProductos] = useState('');
  const [errorAccion, setErrorAccion] = useState('');

  useEffect(() => {
    const cancelarSuscripcion = onSnapshot(
      collection(db, 'cupones'),
      (respuesta) => {
        setCupones(
          respuesta.docs.map((documento) => ({
            ...documento.data(),
            id: documento.id,
          })),
        );
        setErrorLectura('');
        setCargando(false);
      },
      (err) => {
        console.error('No se pudieron cargar los cupones:', err);
        setErrorLectura('No se pudieron cargar los cupones. Inténtalo de nuevo.');
        setCargando(false);
      },
    );

    return cancelarSuscripcion;
  }, []);

  useEffect(() => {
    let activo = true;

    async function cargarProductos() {
      try {
        const respuesta = await getDocs(collection(db, 'Productos nacionales'));
        if (activo) {
          setProductos(
            respuesta.docs.map((documento) => ({
              ...documento.data(),
              id: documento.id,
            })),
          );
        }
      } catch (err) {
        console.error('No se pudieron cargar los productos para los cupones:', err);
        if (activo) {
          setErrorProductos('No se pudieron cargar los artículos disponibles.');
        }
      } finally {
        if (activo) {
          setCargandoProductos(false);
        }
      }
    }

    cargarProductos();

    return () => {
      activo = false;
    };
  }, []);

  const manejarEnvio = async (evento) => {
    evento.preventDefault();
    const codigoLimpio = codigo.trim();
    const porcentajeNumerico = Number(porcentaje);

    if (
      !codigoLimpio ||
      porcentaje.trim() === '' ||
      !Number.isFinite(porcentajeNumerico) ||
      porcentajeNumerico < 0 ||
      porcentajeNumerico > 100
    ) {
      setErrorAccion('Ingresa un código y un porcentaje entre 0 y 100.');
      return;
    }

    setGuardando(true);
    setErrorAccion('');

    try {
      await addDoc(collection(db, 'cupones'), {
        codigo: codigoLimpio,
        porcentaje: porcentajeNumerico,
        productosIds,
        aplicarEnOferta,
      });
      setCodigo('');
      setPorcentaje('');
      setProductosIds([]);
      setAplicarEnOferta(false);
    } catch (err) {
      console.error('No se pudo crear el cupón:', err);
      setErrorAccion('No se pudo crear el cupón. Inténtalo de nuevo.');
    } finally {
      setGuardando(false);
    }
  };

  const manejarEliminacion = async (id) => {
    setEliminandoId(id);
    setErrorAccion('');

    try {
      await deleteDoc(doc(db, 'cupones', id));
    } catch (err) {
      console.error('No se pudo eliminar el cupón:', err);
      setErrorAccion('No se pudo eliminar el cupón. Inténtalo de nuevo.');
    } finally {
      setEliminandoId(null);
    }
  };

  return (
    <section className={styles.container}>
      <h1>Gestión de cupones</h1>

      <form className={styles.formulario} onSubmit={manejarEnvio}>
        <label>
          Código del cupón
          <input
            type="text"
            value={codigo}
            onChange={(evento) => setCodigo(evento.target.value)}
            required
          />
        </label>
        <label>
          Porcentaje de descuento
          <input
            type="number"
            min="0"
            max="100"
            step="any"
            value={porcentaje}
            onChange={(evento) => setPorcentaje(evento.target.value)}
            required
          />
        </label>
        <fieldset className={styles.alcance}>
          <legend>Artículos incluidos</legend>
          <p>
            {productosIds.length === 0
              ? 'Sin selección: el cupón podrá aplicarse a todos los artículos.'
              : `Artículos seleccionados: ${productosIds.length}`}
          </p>
          {cargandoProductos && <p role="status">Cargando artículos...</p>}
          {errorProductos && (
            <p className={styles.error} role="alert">{errorProductos}</p>
          )}
          {!cargandoProductos && !errorProductos && productos.length === 0 && (
            <p>No hay artículos disponibles.</p>
          )}
          {!cargandoProductos && productos.length > 0 && (
            <div className={styles.listaProductos}>
              {productos.map((producto) => (
                <label className={styles.productoOpcion} key={producto.id}>
                  <input
                    type="checkbox"
                    checked={productosIds.includes(producto.id)}
                    onChange={(evento) => {
                      setProductosIds((seleccionActual) =>
                        evento.target.checked
                          ? [...seleccionActual, producto.id]
                          : seleccionActual.filter((id) => id !== producto.id),
                      );
                    }}
                  />
                  <span>
                    {producto.nombre || 'Artículo sin nombre'}
                    {Number(producto.descuentoPorcentaje) > 0 && ' (en oferta)'}
                  </span>
                </label>
              ))}
            </div>
          )}
        </fieldset>
        <label className={styles.opcionOferta}>
          <input
            type="checkbox"
            checked={aplicarEnOferta}
            onChange={(evento) => setAplicarEnOferta(evento.target.checked)}
          />
          Permitir que el cupón se aplique a artículos en oferta
        </label>
        <button type="submit" disabled={guardando}>
          {guardando ? 'Guardando...' : 'Crear cupón'}
        </button>
      </form>

      {errorLectura && (
        <p className={styles.error} role="alert">
          {errorLectura}
        </p>
      )}
      {errorAccion && (
        <p className={styles.error} role="alert">
          {errorAccion}
        </p>
      )}

      <h2>Cupones disponibles</h2>
      {cargando && <p role="status">Cargando cupones...</p>}
      {!cargando && !errorLectura && cupones.length === 0 && (
        <p>No hay cupones registrados.</p>
      )}

      {cupones.length > 0 && (
        <ul className={styles.lista}>
          {cupones.map((cupon) => (
            <li className={styles.cupon} key={cupon.id}>
              <span>
                <strong>{cupon.codigo}</strong> — {cupon.porcentaje}% de descuento
                <br />
                {Array.isArray(cupon.productosIds) && cupon.productosIds.length > 0
                  ? `Artículos seleccionados: ${cupon.productosIds
                      .map((id) => productos.find((producto) => producto.id === id)?.nombre || id)
                      .join(', ')}`
                  : 'Todos los artículos'}
                <br />
                {cupon.aplicarEnOferta
                  ? 'Admite artículos en oferta'
                  : 'No admite artículos en oferta'}
              </span>
              <button
                type="button"
                onClick={() => manejarEliminacion(cupon.id)}
                disabled={eliminandoId === cupon.id}
                aria-label={`Eliminar cupón ${cupon.codigo}`}
              >
                {eliminandoId === cupon.id ? 'Eliminando...' : 'Eliminar'}
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

export default GestionCupones;

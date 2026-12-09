import { useEffect, useState } from 'react';
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  onSnapshot,
} from 'firebase/firestore';
import { db } from '../firebase/config';
import styles from './GestionCupones.module.css';

function GestionCupones() {
  const [cupones, setCupones] = useState([]);
  const [codigo, setCodigo] = useState('');
  const [porcentaje, setPorcentaje] = useState('');
  const [cargando, setCargando] = useState(true);
  const [guardando, setGuardando] = useState(false);
  const [eliminandoId, setEliminandoId] = useState(null);
  const [errorLectura, setErrorLectura] = useState('');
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
      });
      setCodigo('');
      setPorcentaje('');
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

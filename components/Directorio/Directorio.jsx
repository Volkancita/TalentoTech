import { useState, useEffect } from 'react';
import { collection, getDocs } from 'firebase/firestore';
import { db } from '../../firebase/config';
import { TarjetaContacto } from '../TarjetaContacto/TarjetaContacto';
import styles from './Directorio.module.css';

export function Directorio() {
  const [nosotros, setNosotros] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let activo = true;

    async function cargarEquipo() {
      setCargando(true);
      setError(null);

      try {
        const equipoRef = collection(db, 'nosotros');
        const respuesta = await getDocs(equipoRef);

        if (activo) {
          setNosotros(
            respuesta.docs.map((documento) => ({
              ...documento.data(),
              id: documento.id,
            })),
          );
        }
      } catch (err) {
        if (activo) {
          setError(
            err instanceof Error
              ? err.message
              : 'No se pudo cargar la información del equipo de trabajo',
          );
        }
      } finally {
        if (activo) {
          setCargando(false);
        }
      }
    }

    cargarEquipo();

    return () => {
      activo = false;
    };
  }, []);

  return (
    <section className={styles.container}>
      <h3 className={styles.titulo}>Conoce a nuestro Equipo</h3>
      <p className={styles.subtitulo}>Los creadores detrás de esta tienda online</p>

      {cargando && <p className={styles.estadoMensaje}>Cargando team...</p>}
      
      {error && <p className={styles.errorMensaje}>Error: {error}</p>}

      {!cargando && !error && nosotros.length === 0 && (
        <p className={styles.estadoMensaje}>Aún no hay integrantes cargados.</p>
      )}

      {!cargando && !error && nosotros.length > 0 && (
        <div className={styles.grid}>
          {nosotros.map((persona) => (
            <TarjetaContacto
              key={persona.id}
              nombre={persona.nombre}
              puesto={persona.puesto}
              email={persona.email}
              foto={persona.foto}
            />
          ))}
        </div>
      )}
    </section>
  );
}

export default Directorio;
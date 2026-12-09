import styles from './Carousel.module.css';
import { useEffect, useState } from 'react';

const SLIDES = [
  { img: '/carousel/banner1.jpg', texto: 'San-X' },
  { img: '/carousel/carousel3.jpg', texto: 'Keychains' },
  { img: '/carousel/banner2.jpg', texto: 'Hogar y Papelería' },
];

/** Carrusel con autoplay hecho con useState + useEffect (sin JS de Bootstrap). */
function Carousel({ intervalo = 5000 }) {
  const [actual, setActual] = useState(0);
  const [pausado, setPausado] = useState(false);

  const ir = (i) => setActual((i + SLIDES.length) % SLIDES.length);

  useEffect(() => {
    if (pausado) return;
    const id = setInterval(() => setActual((a) => (a + 1) % SLIDES.length), intervalo);
    return () => clearInterval(id);
  }, [pausado, intervalo]);

  return (
    <div
      className={styles['slice-carousel']}
      aria-roledescription="carrusel"
      onMouseEnter={() => setPausado(true)}
      onMouseLeave={() => setPausado(false)}
    >
      <div
        className={styles['slice-carousel__pista']}
        style={{ transform: `translateX(-${actual * 100}%)` }}
      >
        {SLIDES.map((s, i) => (
          <div className={styles['slice-carousel__item']} key={s.img} aria-hidden={i !== actual}>
            <img src={s.img} alt={s.texto} />
            <span className={styles['slice-carousel__caption']}>{s.texto}</span>
          </div>
        ))}
      </div>

      <button
        className={`${styles['slice-carousel__ctrl']} ${styles['slice-carousel__ctrl--prev']}`}
        onClick={() => ir(actual - 1)}
        aria-label="Anterior"
      >
        ‹
      </button>
      <button
        className={`${styles['slice-carousel__ctrl']} ${styles['slice-carousel__ctrl--next']}`}
        onClick={() => ir(actual + 1)}
        aria-label="Siguiente"
      >
        ›
      </button>

      <div className={styles['slice-carousel__dots']}>
        {SLIDES.map((s, i) => (
          <button
            key={s.img}
            className={i === actual ? styles.activo : ''}
            onClick={() => ir(i)}
            aria-label={`Imagen ${i + 1}`}
            aria-current={i === actual}
          />
        ))}
      </div>
    </div>
  );
}

export default Carousel;

import { useState } from 'react';
import { Link } from 'react-router-dom';
import styles from './Item.module.css';
import { useCart } from '../../context/CartContext';
import { getPrecioFinal } from '../../utils/productos';

export function Item({
  id,
  nombre,
  precio,
  descuentoPorcentaje = 0,
  stock,
  imagen,
  categoria,
  detalleLink,
}) {
  const [cantidad, setCantidad] = useState(1);
  const [esFavorito, setEsFavorito] = useState(false);
  const { addToCart, getCantidadActual } = useCart();
  const precioFinal = getPrecioFinal(precio, descuentoPorcentaje);
  const cantidadActual = getCantidadActual(id);
  const stockDisponible = Math.max(0, Number(stock || 0) - cantidadActual);
  const sinStockDisponible = stockDisponible <= 0;

  const incrementar = () => {
    if (cantidad < stockDisponible) setCantidad(cantidad + 1);
  };

  const decrementar = () => {
    if (cantidad > 1) setCantidad(cantidad - 1);
  };

  const marcarComoFavorito = () => {
    setEsFavorito(!esFavorito);
  };

  const agregarAlCarrito = () => {
    if (sinStockDisponible) return;

    const cantidadAAgregar = Math.min(cantidad, stockDisponible);
    addToCart(
      {
        id,
        nombre,
        precio: precioFinal,
        precioOriginal: Number(precio),
        descuentoPorcentaje,
        stock,
        imagen,
        categoria,
      },
      cantidadAAgregar,
    );
    setCantidad(1);
    alert(`Agregaste ${cantidad} unidades de ${nombre} al carrito.`);
  };

  return (
    <div className={styles.card}>
      <span onClick={marcarComoFavorito} className={styles.favorito}>
        {esFavorito ? '★' : '☆'}
      </span>

      {imagen && <img src={imagen} alt={nombre} className={styles.image} />}

      <h3 className={styles.title}>{nombre}</h3>
      {categoria && <p className={styles.category}>{categoria}</p>}
      {Number(descuentoPorcentaje) > 0 ? (
        <p className={styles.price}>
          <del className={styles.precioOriginal}>${precio}</del>
          <span>${precioFinal}</span>
          <span className={styles.descuento}>-{descuentoPorcentaje}%</span>
        </p>
      ) : (
        <p className={styles.price}>Precio: ${precio}</p>
      )}
      <p className={styles.stock}>Stock disponible: {stock}</p>
      <p>En el carrito: {cantidadActual}</p>

      {detalleLink && (
        <Link className={styles.detailLink} to={detalleLink}>
          Ver detalle
        </Link>
      )}

      <div className={styles.counterContainer}>
        <button
          onClick={decrementar}
          className={styles.counterButton}
          disabled={cantidad <= 1}
          aria-label={`Quitar una unidad de ${nombre}`}
        >
          -
        </button>
        <span style={{ fontWeight: 'bold' }}>{cantidad}</span>
        <button
          onClick={incrementar}
          className={styles.counterButton}
          disabled={cantidad >= stockDisponible}
          aria-label={`Agregar una unidad de ${nombre}`}
        >
          +
        </button>
      </div>

      <button
        onClick={agregarAlCarrito}
        className={styles.addButton}
        disabled={sinStockDisponible}
      >
        {sinStockDisponible ? 'Stock agotado' : 'Agregar al Carrito'}
      </button>
    </div>
  );
}
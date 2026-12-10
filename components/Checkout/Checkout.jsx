import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { doc, runTransaction } from 'firebase/firestore';
import { db } from '../../firebase/config';
import { useCart } from '../../context/CartContext';
import styles from './Checkout.module.css';

const metodosPago = [
  { id: 'tarjeta-prueba', nombre: 'Tarjeta (prueba)' },
  { id: 'mercado-pago-prueba', nombre: 'Mercado Pago (prueba)' },
];

const formatoPrecio = new Intl.NumberFormat('es-AR', {
  style: 'currency',
  currency: 'ARS',
  maximumFractionDigits: 2,
});

function Checkout() {
  const {
    appliedCoupon,
    cart,
    clearCart,
    getCartSubtotal,
    getCouponDiscount,
    getCartTotal,
  } = useCart();
  const [procesando, setProcesando] = useState(false);
  const [compraConfirmada, setCompraConfirmada] = useState(false);
  const [error, setError] = useState('');
  const pagoEnCurso = useRef(false);

  const finalizarCompra = async (metodoPago) => {
    if (pagoEnCurso.current || cart.length === 0) {
      return;
    }

    pagoEnCurso.current = true;
    setProcesando(true);
    setError('');

    const cantidadesPorProducto = new Map();
    for (const item of cart) {
      cantidadesPorProducto.set(
        item.id,
        (cantidadesPorProducto.get(item.id) || 0) + item.quantity,
      );
    }

    try {
      await runTransaction(db, async (transaction) => {
        const productos = [];

        for (const [productoId, cantidad] of cantidadesPorProducto) {
          const referencia = doc(db, 'Productos nacionales', productoId);
          const snapshot = await transaction.get(referencia);

          if (!snapshot.exists()) {
            throw new Error('Uno de los productos ya no está disponible.');
          }

          const stock = Number(snapshot.data().stock);
          if (!Number.isFinite(stock) || stock < cantidad) {
            throw new Error(
              `Stock insuficiente para "${snapshot.data().nombre || 'un producto'}".`,
            );
          }

          productos.push({ referencia, stock, cantidad });
        }

        for (const producto of productos) {
          transaction.update(producto.referencia, {
            stock: producto.stock - producto.cantidad,
          });
        }
      });

      console.info(`Compra de prueba procesada con ${metodoPago}.`);
      clearCart();
      setCompraConfirmada(true);
    } catch (err) {
      console.error('No se pudo completar la compra:', err);
      setError(
        err instanceof Error
          ? err.message
          : 'No se pudo completar la compra. Inténtalo de nuevo.',
      );
    } finally {
      pagoEnCurso.current = false;
      setProcesando(false);
    }
  };

  if (compraConfirmada) {
    return (
      <section className={styles.confirmacion} role="status">
        <h1>Gracias por tu compra</h1>
        <p>Tu compra de prueba se procesó correctamente.</p>
        <Link to="/productos" className={styles.boton}>
          Volver a productos
        </Link>
      </section>
    );
  }

  if (cart.length === 0) {
    return (
      <section className={styles.confirmacion}>
        <h1>No hay productos para pagar</h1>
        <p>Agrega productos al carrito antes de continuar.</p>
        <Link to="/productos" className={styles.boton}>
          Ver productos
        </Link>
      </section>
    );
  }

  return (
    <section className={styles.container}>
      <h1>Medios de pago</h1>
      <p className={styles.descripcion}>
        Selecciona una opción de prueba para completar tu compra.
      </p>

      <ul className={styles.resumen}>
        {cart.map((item) => (
          <li key={item.id}>
            <span>
              {item.nombre} × {item.quantity}
            </span>
            <strong>
              {formatoPrecio.format(Number(item.precio) * item.quantity)}
            </strong>
          </li>
        ))}
        <li className={styles.subtotal}>
          <span>Subtotal</span>
          <strong>{formatoPrecio.format(getCartSubtotal())}</strong>
        </li>
        {appliedCoupon && (
          <li className={styles.descuento}>
            <span>Descuento del cupón ({appliedCoupon.codigo})</span>
            <strong>−{formatoPrecio.format(getCouponDiscount())}</strong>
          </li>
        )}
        <li className={styles.total}>
          <span>Total</span>
          <strong>{formatoPrecio.format(getCartTotal())}</strong>
        </li>
      </ul>

      {error && (
        <p className={styles.error} role="alert">
          {error}
        </p>
      )}

      <div className={styles.metodos}>
        {metodosPago.map((metodo) => (
          <button
            key={metodo.id}
            className={styles.opcion}
            type="button"
            onClick={() => finalizarCompra(metodo.nombre)}
            disabled={procesando}
          >
            {procesando ? 'Procesando compra...' : metodo.nombre}
          </button>
        ))}
      </div>

      <Link to="/carrito" className={styles.volver}>
        Volver al carrito
      </Link>
    </section>
  );
}

export default Checkout;

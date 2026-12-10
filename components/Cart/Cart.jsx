import { useState } from 'react';
import { Link } from 'react-router-dom';
import { collection, getDocs } from 'firebase/firestore';
import { db } from '../../firebase/config';
import { useCart } from '../../context/CartContext';
import styles from './Cart.module.css';

const formatoPrecio = new Intl.NumberFormat('es-AR', {
  style: 'currency',
  currency: 'ARS',
  maximumFractionDigits: 2,
});

function Cart() {
  const {
    appliedCoupon,
    cart,
    clearCart,
    getCartQuantity,
    getCartSubtotal,
    getCouponDiscount,
    getCartTotal,
    removeItem,
    setAppliedCoupon,
    updateQuantity,
  } = useCart();
  const [codigoCupon, setCodigoCupon] = useState('');
  const [validandoCupon, setValidandoCupon] = useState(false);
  const [errorCupon, setErrorCupon] = useState('');
  const cantidadTotal = getCartQuantity();

  const aplicarCupon = async (evento) => {
    evento.preventDefault();

    if (cart.length === 0) {
      setErrorCupon('Agrega productos al carrito antes de aplicar un cupón.');
      return;
    }

    const codigoIngresado = codigoCupon.trim().toLocaleLowerCase();

    if (!codigoIngresado) {
      setErrorCupon('Ingresa un código de cupón.');
      return;
    }

    setValidandoCupon(true);
    setErrorCupon('');

    try {
      const respuesta = await getDocs(collection(db, 'cupones'));
      const documento = respuesta.docs.find(
        (cupon) =>
          String(cupon.data().codigo || '').trim().toLocaleLowerCase() ===
          codigoIngresado,
      );

      if (!documento) {
        setErrorCupon('El cupón es incorrecto. Revisa el código e inténtalo otra vez.');
        return;
      }

      const cupon = { ...documento.data(), id: documento.id };
      const porcentaje = Number(cupon.porcentaje);
      if (!Number.isFinite(porcentaje) || porcentaje < 0 || porcentaje > 100) {
        setErrorCupon('El cupón es incorrecto o tiene un descuento inválido.');
        return;
      }

      const productosIds = Array.isArray(cupon.productosIds)
        ? cupon.productosIds
        : [];
      const hayProductosAplicables = cart.some((item) => {
        const esOferta =
          item.oferta === true || Number(item.descuentoPorcentaje) > 0;
        const productoPermitido =
          productosIds.length === 0 || productosIds.includes(item.id);
        return (
          productoPermitido &&
          (!esOferta || cupon.aplicarEnOferta === true)
        );
      });

      if (!hayProductosAplicables) {
        setErrorCupon('Este cupón no aplica a los productos del carrito.');
        return;
      }

      setAppliedCoupon(cupon);
      setCodigoCupon('');
    } catch (err) {
      console.error('No se pudo validar el cupón:', err);
      setErrorCupon('No se pudo validar el cupón. Inténtalo de nuevo.');
    } finally {
      setValidandoCupon(false);
    }
  };

  const quitarCupon = () => {
    setAppliedCoupon(null);
    setErrorCupon('');
  };

  const seccionCupon = (
    <section className={styles.seccionCupon} aria-label="Cupón de descuento">
      <form className={styles.formularioCupon} onSubmit={aplicarCupon}>
        <label htmlFor="codigoCupon">¿Tienes un cupón?</label>
        <div className={styles.entradaCupon}>
          <input
            id="codigoCupon"
            type="text"
            value={codigoCupon}
            onChange={(evento) => setCodigoCupon(evento.target.value)}
            placeholder="Ingresa el código"
            autoComplete="off"
            disabled={cart.length === 0 || validandoCupon}
          />
          <button type="submit" disabled={cart.length === 0 || validandoCupon}>
            {validandoCupon ? 'Validando...' : 'Aplicar'}
          </button>
        </div>
        {cart.length === 0 && (
          <p className={styles.ayudaCupon}>
            Agrega productos al carrito para poder aplicar un cupón.
          </p>
        )}
        {errorCupon && (
          <p className={styles.errorCupon} role="alert">
            {errorCupon}
          </p>
        )}
        {appliedCoupon && (
          <p className={styles.cuponAplicado} role="status">
            Cupón <strong>{appliedCoupon.codigo}</strong> aplicado (
            {appliedCoupon.porcentaje}% de descuento en productos elegibles).
            <button type="button" onClick={quitarCupon}>
              Quitar cupón
            </button>
          </p>
        )}
      </form>
    </section>
  );

  if (cart.length === 0) {
    return (
      <section className={styles.vacio}>
        <h1>El carrito está vacío</h1>
        <p>Agrega productos para continuar tu compra.</p>
        <Link to="/productos" className={styles.botonPrincipal}>
          Ver Productos
        </Link>
      </section>
    );
  }

  return (
    <section className={styles.container}>
      <header className={styles.encabezado}>
        <div>
          <h1>Carrito de compras</h1>
          <p>
            {cantidadTotal} {cantidadTotal === 1 ? 'artículo' : 'artículos'} en tu
            carrito
          </p>
        </div>
        <button className={styles.botonTexto} type="button" onClick={clearCart}>
          Vaciar carrito
        </button>
      </header>

      {seccionCupon}

      <div className={styles.lista}>
        {cart.map((item) => (
          <article key={item.id} className={styles.articulo}>
            {item.imagen ? (
              <img
                className={styles.imagen}
                src={item.imagen}
                alt={item.nombre}
                loading="lazy"
              />
            ) : (
              <div className={styles.imagenVacia} aria-hidden="true">
                Sin imagen
              </div>
            )}

            <div className={styles.detalle}>
              <h2>{item.nombre}</h2>
              {item.categoria && (
                <p className={styles.categoria}>{item.categoria}</p>
              )}
              {item.descuentoPorcentaje > 0 && (
                <p className={styles.precioOriginal}>
                  Precio regular:{' '}
                  <del>{formatoPrecio.format(Number(item.precioOriginal))}</del>
                </p>
              )}
              <p className={styles.precioUnitario}>
                {formatoPrecio.format(Number(item.precio))}{' '}
                <span>por unidad</span>
              </p>
            </div>

            <div className={styles.cantidad}>
              <span className={styles.etiqueta}>Cantidad</span>
              <div className={styles.controlesCantidad}>
                <button
                  type="button"
                  onClick={() => updateQuantity(item.id, item.quantity - 1)}
                  disabled={item.quantity <= 1}
                  aria-label={`Quitar una unidad de ${item.nombre}`}
                >
                  −
                </button>
                <output aria-live="polite">{item.quantity}</output>
                <button
                  type="button"
                  onClick={() => updateQuantity(item.id, item.quantity + 1)}
                  disabled={item.quantity >= Number(item.stock)}
                  aria-label={`Agregar una unidad de ${item.nombre}`}
                >
                  +
                </button>
              </div>
              <span className={styles.stock}>Stock: {item.stock}</span>
            </div>

            <div className={styles.subtotal}>
              <span className={styles.etiqueta}>Subtotal</span>
              <strong>
                {formatoPrecio.format(Number(item.precio) * item.quantity)}
              </strong>
              <button
                type="button"
                className={styles.botonEliminar}
                onClick={() => removeItem(item.id)}
              >
                Eliminar
              </button>
            </div>
          </article>
        ))}
      </div>

      <footer className={styles.resumen}>
        <div className={styles.lineaResumen}>
          <span>Subtotal</span>
          <strong>{formatoPrecio.format(getCartSubtotal())}</strong>
        </div>
        {appliedCoupon && (
          <div className={styles.lineaDescuento}>
            <span>Descuento del cupón ({appliedCoupon.codigo})</span>
            <strong>−{formatoPrecio.format(getCouponDiscount())}</strong>
          </div>
        )}
        <div className={styles.total}>
          <span>Total a pagar</span>
          <strong>{formatoPrecio.format(getCartTotal())}</strong>
        </div>
        <div className={styles.acciones}>
          <Link to="/productos" className={styles.botonSecundario}>
            Seguir comprando
          </Link>
          <Link
            to="/pago"
            className={styles.botonPrincipal}
          >
            Finalizar compra
          </Link>
        </div>
      </footer>
    </section>
  );
}

export default Cart;

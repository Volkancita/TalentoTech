import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import styles from './Cart.module.css';

const formatoPrecio = new Intl.NumberFormat('es-AR', {
  style: 'currency',
  currency: 'ARS',
  maximumFractionDigits: 2,
});

function Cart() {
  const {
    cart,
    clearCart,
    getCartQuantity,
    getCartTotal,
    removeItem,
    updateQuantity,
  } = useCart();
  const cantidadTotal = getCartQuantity();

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

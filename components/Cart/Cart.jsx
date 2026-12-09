import { useCart } from '../../context/CartContext';
import { Link } from 'react-router-dom';

function Cart() {
  const { cart, clearCart, getCartTotal, removeItem } = useCart();

  if (cart.length === 0) {
    return (
      <div>
        <h1>El carrito está vacío</h1>
        <p>Agrega productos para continuar la compra.</p>
        <Link to="/productos" className="btn-volver">
          Ver Productos
        </Link>
      </div>
    );
  }

  return (
    <div>
      <h1>Carrito de Compras</h1>
      {cart.map((item) => (
        <div key={item.id} className="cart-item">
          <h2>{item.nombre}</h2>
          <p>Cantidad: {item.quantity}</p>
          {item.descuentoPorcentaje > 0 && (
            <p>
              Precio regular: <del>${item.precioOriginal}</del>
            </p>
          )}
          <p>Precio unitario: ${item.precio}</p>
          <p>Subtotal: ${item.precio * item.quantity}</p>
          <button onClick={() => removeItem(item.id)}>Eliminar</button>
        </div>
      ))}
      <hr />
      <h2>Total a pagar: ${getCartTotal()}</h2>
      <button onClick={clearCart}>Vaciar Carrito</button>
      <Link
        to="/"
        onClick={() => alert('Gracias por comprar')}
        className="btn-finalizar"
      >
        Finalizar Compra
      </Link>
    </div>
  );
}

export default Cart;

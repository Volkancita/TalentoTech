import { useCart } from '../../context/CartContext';

function Cart() {
  const { cart, clearCart, getCartTotal } = useCart();

  if (cart.length === 0) {
    return (
      <div>
        <h1>El carrito está vacío</h1>
        <p>Agrega productos para continuar la compra.</p>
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
          <p>Precio unitario: ${item.precio}</p>
          <p>Subtotal: ${item.precio * item.quantity}</p>
        </div>
      ))}
      <hr />
      <h2>Total a pagar: ${getCartTotal()}</h2>
      <button onClick={clearCart}>Vaciar Carrito</button>
    </div>
  );
}

export default Cart;

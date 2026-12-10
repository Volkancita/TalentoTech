import { createContext, useContext, useState } from 'react';

export const CartContext = createContext(null);

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart debe ser usado dentro de un CartProvider');
  }
  return context;
};

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);

  const addToCart = (product, quantity) => {
    setCart((currentCart) => {
      const itemInCart = currentCart.find((item) => item.id === product.id);
      const stock = Number(product.stock) || 0;
      const cantidadActual = itemInCart?.quantity || 0;
      const cantidadSolicitada = Math.max(0, Math.floor(Number(quantity) || 0));
      const cantidadDisponible = Math.max(0, stock - cantidadActual);
      const cantidadAAgregar = Math.min(cantidadSolicitada, cantidadDisponible);

      if (cantidadAAgregar === 0) {
        return currentCart;
      }

      if (itemInCart) {
        return currentCart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + cantidadAAgregar }
            : item
        );
      }
      return [...currentCart, { ...product, quantity: cantidadAAgregar }];
    });
  };

  const getCantidadActual = (productId) => {
    const item = cart.find((cartItem) => cartItem.id === productId);
    return item ? item.quantity : 0;
  };

  const removeItem = (productId) => {
    setCart((currentCart) =>
      currentCart.filter((item) => item.id !== productId)
    );
  };

  const updateQuantity = (productId, quantity) => {
    setCart((currentCart) =>
      currentCart.map((item) => {
        if (item.id !== productId) {
          return item;
        }

        const stock = Math.floor(Number(item.stock) || 0);
        if (stock < 1) {
          return item;
        }
        const cantidad = Math.floor(Number(quantity) || 1);
        return {
          ...item,
          quantity: Math.min(Math.max(1, cantidad), stock),
        };
      }),
    );
  };

  const isInCart = (productId) =>
    cart.some((item) => item.id === productId);

  const clearCart = () => {
    setCart([]);
  };

  const getCartQuantity = () =>
    cart.reduce((total, item) => total + item.quantity, 0);

  const getCartTotal = () =>
    cart.reduce((total, item) => total + item.precio * item.quantity, 0);

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        getCantidadActual,
        removeItem,
        updateQuantity,
        isInCart,
        clearCart,
        getCartQuantity,
        getCartTotal,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

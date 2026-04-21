import React, { createContext, useContext, useState } from 'react';

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);

  const addToCart = (meal) => {
    const mealId = meal._id || meal.id;
    setCartItems(prev => {
      const existing = prev.find(i => (i._id || i.id) === mealId);
      if (existing) {
        return prev.map(i => (i._id || i.id) === mealId ? { ...i, quantity: i.quantity + 1 } : i);
      }
      return [...prev, { ...meal, quantity: 1 }];
    });
  };

  const increaseQuantity = (id) => {
    setCartItems(prev => prev.map(i => (i._id || i.id) === id ? { ...i, quantity: i.quantity + 1 } : i));
  };

  const decreaseQuantity = (id) => {
    setCartItems(prev => {
      const item = prev.find(i => (i._id || i.id) === id);
      if (item.quantity === 1) return prev.filter(i => (i._id || i.id) !== id);
      return prev.map(i => (i._id || i.id) === id ? { ...i, quantity: i.quantity - 1 } : i);
    });
  };

  const removeFromCart = (id) => {
    setCartItems(prev => prev.filter(i => (i._id || i.id) !== id));
  };

  const clearCart = () => {
    setCartItems([]);
  };

  const totalItems = cartItems.reduce((sum, i) => sum + i.quantity, 0);
  const totalPrice = cartItems.reduce((sum, i) => sum + i.price * i.quantity, 0);

  return (
    <CartContext.Provider value={{
      cartItems, cartOpen, setCartOpen,
      addToCart, increaseQuantity, decreaseQuantity, removeFromCart, clearCart,
      totalItems, totalPrice
    }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  return useContext(CartContext);
}

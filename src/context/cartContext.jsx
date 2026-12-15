import { createContext, useEffect, useState } from "react";

export const CartContext = createContext(null);

const STORAGE_KEY = "bloom_cart";

function readStoredCart() {
  try {
    const stored = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return Array.isArray(stored) ? stored : [];
  } catch {
    return [];
  }
}

export function CartProvider({ children }) {
  // The cart is kept in the browser: it survives a refresh without needing an account.
  const [cartItems, setCartItems] = useState(readStoredCart);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cartItems));
  }, [cartItems]);

  const addToCart = (item) => {
    setCartItems((previous) => {
      const existing = previous.find((entry) => entry.id === item.id && entry.size === item.size);
      if (existing) {
        return previous.map((entry) =>
          entry.id === item.id && entry.size === item.size
            ? { ...entry, quantity: entry.quantity + item.quantity }
            : entry
        );
      }
      return [...previous, item];
    });
  };

  const removeFromCart = (id, size) => {
    setCartItems((previous) =>
      previous.filter((entry) => !(entry.id === id && entry.size === size))
    );
  };

  const updateItemQuantity = (id, size, newQuantity) => {
    setCartItems((previous) =>
      previous.map((entry) =>
        entry.id === id && entry.size === size ? { ...entry, quantity: newQuantity } : entry
      )
    );
  };

  const cartTotal = cartItems.reduce(
    (sum, entry) => sum + Number(entry.price) * entry.quantity,
    0
  );
  const cartCount = cartItems.reduce((sum, entry) => sum + entry.quantity, 0);

  const value = {
    cartItems,
    addToCart,
    removeFromCart,
    updateItemQuantity,
    cartTotal,
    cartCount,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

"use client";

import React, { createContext, useCallback, useContext, useMemo, useSyncExternalStore } from "react";

const STORAGE_KEY = "ipsports_cart_v1";
const CART_EVENT = "ipsports-cart-change";
const EMPTY_SNAPSHOT = "[]";

const CartContext = createContext({
  items: [],
  totalCount: 0,
  subtotal: 0,
  addItem: () => {},
  updateQuantity: () => {},
  removeItem: () => {},
  clearCart: () => {},
});

function subscribe(callback) {
  window.addEventListener("storage", callback);
  window.addEventListener(CART_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(CART_EVENT, callback);
  };
}

function getSnapshot() {
  try {
    return window.localStorage.getItem(STORAGE_KEY) || EMPTY_SNAPSHOT;
  } catch {
    return EMPTY_SNAPSHOT;
  }
}

function getServerSnapshot() {
  return EMPTY_SNAPSHOT;
}

function writeCart(nextItems) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(nextItems));
  } catch {
    // ignore storage quota errors
  }
  window.dispatchEvent(new Event(CART_EVENT));
}

export default function CartProvider({ children }) {
  const raw = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  const items = useMemo(() => {
    try {
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }, [raw]);

  const addItem = useCallback(
    (product, quantity = 1) => {
      const qty = Math.max(1, Number(quantity) || 1);
      const existing = items.find((i) => i.id === product.id);
      const next = existing
        ? items.map((i) =>
            i.id === product.id ? { ...i, quantity: i.quantity + qty } : i
          )
        : [
            ...items,
            {
              id: product.id,
              slug: product.slug,
              name: product.name,
              price: product.price,
              priceNumber: product.priceNumber,
              style: product.style,
              image: product.image,
              quantity: qty,
            },
          ];
      writeCart(next);
    },
    [items]
  );

  const updateQuantity = useCallback(
    (id, quantity) => {
      const qty = Number(quantity);
      const next =
        qty <= 0
          ? items.filter((i) => i.id !== id)
          : items.map((i) => (i.id === id ? { ...i, quantity: qty } : i));
      writeCart(next);
    },
    [items]
  );

  const removeItem = useCallback(
    (id) => {
      writeCart(items.filter((i) => i.id !== id));
    },
    [items]
  );

  const clearCart = useCallback(() => {
    writeCart([]);
  }, []);

  const totalCount = useMemo(
    () => items.reduce((sum, i) => sum + i.quantity, 0),
    [items]
  );

  const subtotal = useMemo(
    () => items.reduce((sum, i) => sum + i.priceNumber * i.quantity, 0),
    [items]
  );

  return (
    <CartContext.Provider
      value={{
        items,
        totalCount,
        subtotal,
        addItem,
        updateQuantity,
        removeItem,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  return useContext(CartContext);
}

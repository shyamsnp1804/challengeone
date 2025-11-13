import React, { createContext, useContext, useReducer } from "react";

const CartContext = createContext();

const initialState = {
  items: {},
};

function reducer(state, action) {
  switch (action.type) {
    case "ADD": {
      const p = action.product;
      const current = state.items[p.id] ? state.items[p.id].qty : 0;
      return {
        ...state,
        items: {
          ...state.items,
          [p.id]: { product: p, qty: current + 1 },
        },
      };
    }
    case "INCREMENT": {
      const id = action.id;
      const existing = state.items[id];
      if (!existing) return state;
      return {
        ...state,
        items: {
          ...state.items,
          [id]: { ...existing, qty: existing.qty + 1 },
        },
      };
    }
    case "SET_QTY": {
      const { id, qty } = action;
      const existing = state.items[id];
      // If the item didn't exist and qty <= 0, nothing to do
      if (!existing && qty <= 0) return state;
      // remove if qty <= 0
      if (qty <= 0) {
        const copy = { ...state.items };
        delete copy[id];
        return { ...state, items: copy };
      }
      return {
        ...state,
        items: {
          ...state.items,
          [id]: { ...state.items[id], qty },
        },
      };
    }
    default:
      return state;
  }
}

export function CartProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState);

  const addToCart = (product) => dispatch({ type: "ADD", product });
  const increment = (id) => dispatch({ type: "INCREMENT", id });
  const setQty = (id, qty) => dispatch({ type: "SET_QTY", id, qty });

  const getItemQty = (id) => (state.items[id] ? state.items[id].qty : 0);
  const totalItems = Object.values(state.items).reduce(
    (s, it) => s + it.qty,
    0
  );

  return (
    <CartContext.Provider
      value={{ state, addToCart, increment, setQty, getItemQty, totalItems }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return ctx;
}

export { CartContext };

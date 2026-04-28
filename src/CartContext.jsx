import React, { createContext, useReducer } from "react";

export const CartContext = createContext();

const cartReducer = (state, action) => {
  switch (action.type) {

    case "ADD":
      return [...state, action.payload];

    case "REMOVE":
      return state.filter((item, index) => index !== action.index);

    case "UPDATE":
      return state.map((item, index) =>
        index === action.index
          ? { ...item, qty: item.qty + 1 }
          : item
      );

    default:
      return state;
  }
};

export const CartProvider = ({ children }) => {
  const [cart, dispatch] = useReducer(cartReducer, []);

  return (
    <CartContext.Provider value={{ cart, dispatch }}>
      {children}
    </CartContext.Provider>
  );
};
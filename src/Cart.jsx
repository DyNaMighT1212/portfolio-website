// File: src/Cart.jsx

import React, { useContext } from "react";
import { CartContext } from "./CartContext";

function Cart() {
  const { cart, dispatch } = useContext(CartContext);

  return (
    <div>
      <h2>Shopping Cart</h2>

      <button
        onClick={() =>
          dispatch({
            type: "ADD",
            payload: { name: "Item", qty: 1 }
          })
        }
      >
        Add Item
      </button>

     
      {cart.map((item, index) => (
        <div key={index}>
          <p>{item.name} - Qty: {item.qty}</p>

          <button onClick={() => dispatch({ type: "UPDATE", index })}>
            +
          </button>

          <button onClick={() => dispatch({ type: "REMOVE", index })}>
            Remove
          </button>
        </div>
      ))}
    </div>
  );
}

export default Cart;
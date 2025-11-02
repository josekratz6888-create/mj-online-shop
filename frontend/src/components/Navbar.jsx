import React from "react";
import axios from "axios";

export default function Cart({ cart, setCart }) {
  const total = cart.reduce((sum, i) => sum + i.price * i.qty, 0);

  const checkout = async () => {
    const res = await axios.post(
      `${import.meta.env.VITE_API_URL}/api/checkout/create-session`,
      { items: cart }
    );
    window.location.href = res.data.url;
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Your Cart</h2>
      {cart.map((i) => (
        <div key={i.id}>
          {i.name} x {i.qty} = ${i.price * i.qty}
        </div>
      ))}
      <h3>Total: ${total}</h3>
      <button disabled={cart.length === 0} onClick={checkout}>
        Checkout
      </button>
    </div>
  );
}

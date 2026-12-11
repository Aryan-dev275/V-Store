import React from "react";

const Cart = ({ cart }) => {
  if (cart.length == 0) {
    return <h1>Your Cart is Empty...</h1>;
  }
  return (
    <div className="bg-linear-to-b from-[#171717] to-[#0a0a0a]">
      <h1>Cart</h1>
      {cart.map((item) => (
        <div key={item.id}>
          <h2>{item.name}</h2>
          <p>Quantity: {item.quantity}</p>
          <p>₹ {item.price}</p>
        </div>
      ))}
    </div>
  );
};

export default Cart;

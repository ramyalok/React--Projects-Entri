import React from "react";

const Cart = ({ cart ,setCart }) => {
  const remove = (indexToRemove) => {
    setCart((prev) => prev.filter((_, index) => index !== indexToRemove));
  }; 
  return (
    <div className="p-5 bg-white shadow m-5 rounded">
      <h2 className="text-2xl font-bold mb-4">🛒 Cart Items</h2>

      {cart.length === 0 ? (
        <p className="text-gray-500">No items in cart</p>
      ) : (
        cart.map((item,index) => (
          <div
            key={index}
            className="flex justify-between items-center border-b py-2"
          >
            <p>{item.title}</p>
            <p className="text-rose-600">
              ₹ {item.price} <button className="cursor-pointer" onClick={(()=>{remove(index)})}> ❎</button>
            </p>
          </div>
        ))
      )}
    </div>
  );
};

export default Cart;

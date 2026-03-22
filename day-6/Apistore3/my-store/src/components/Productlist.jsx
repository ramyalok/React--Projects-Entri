import React, { useEffect, useState } from "react";
import axios from "axios";
const Productlist = ({ category,cart, setCart }) => {
  const [products, setProducts] = useState([]);
  const [visiblecount, setVisiblecount] = useState(8);
  const [error, setError] = useState(" ");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchproducts = async () => {
      try {
        setLoading(true);
        const response = await axios.get("https://fakestoreapi.com/products");
        console.log("hi am axios data", response.data);
        setProducts(response.data);
        setLoading(false);
      } catch (error) {
        setError("Failed to load errors");
      }
    };
    fetchproducts();
  }, []);

  const showMore = () => {
    setVisiblecount((initialvalue) => initialvalue + 12);
  };
  const showLess = () => {
    setVisiblecount(8);
  };
  const addToCart = (product) => {
    setCart((prev) => [...prev, product]);
  };
  const buyNow = (product) => {
    alert(
      `you have successfully purchased  ${product.title} with the Price: ₹ ${product.price}`,
    );
  };
  // const VisibleProducts = products.slice(0, visiblecount);
  //   console.log(VisibleProducts);
  const filteredProducts =
    category === "all"
      ? products
      : products.filter((item) => item.category === category);

  const VisibleProducts = filteredProducts.slice(0, visiblecount);
  return (
    <>
      <div className="bg-rose-100 w-100%">
        {error && <p>{error}</p>}
        <h1 className="text-3xl font-bold text-center my-5 p-3 text-rose-600 shadow rounded-lg">
          My Products
        </h1>

        {loading ? ( // ✅ Spinner
          <div className="flex justify-center items-center h-64">
            <div className="w-12 h-12 border-4 border-rose-500 border-t-transparent rounded-full animate-spin"></div>
          </div>
        ) : (
          // ✅ Products
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 p-5">
            {VisibleProducts.map((item) => (
              <div
                key={item.id}
                className="border border-gray-300 p-3 mt-4 rounded shadow transition hover:shadow-xl hover:scale-105 hover:-translate-y-2 "
              >
                <div>
                  <img src={item.image} className="h-40 mx-auto" />
                  {/* h-12 overflow-y-auto ,truncate ,h-12 overflow-hidden--avoid toolong line but it recommend to use lineclamp */}
                  {/* npm install @tailwindcss/line-clamp // line-clamp-2 */}
                  <h2 className="text-sm text-center font-bold h-14 line-clamp-2 mt-5">
                    {item.title}
                  </h2>
                </div>
                <div className="flex justify-between mt-4 border-t border-gray-300 font-bold pt-2">
                  <p className="text-rose-600">₹ {item.price}</p>
                  <p className="text-rose-600">⭐ {item.rating.rate}</p>
                </div>
                <div className="flex justify-between mt-4 gap-2 pt-2">
                  <button
                    onClick={() => buyNow(item)}
                    className="flex-1 text-sm cursor-pointer text-rose-700 bg-white font-semibold hover:bg-rose-600 hover:text-white  
    rounded-lg py-2 transition"
                  >
                    Buy Now
                  </button>
                  <button
                    onClick={() => addToCart(item)}
                    className="flex-1 text-sm cursor-pointer text-rose-700 bg-white font-semibold hover:bg-rose-600 hover:text-white 
    rounded-lg py-2  transition"
                  >
                    Add To Cart
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {visiblecount < products.length && (
          <>
            <div className="flex justify-center items-center gap-4">
              <button
                className="text-xl
               cursor-pointer text-rose-700 font-bold bg-white
                rounded-lg shadow-lg p-5 mb-5 hover:bg-rose-600 hover:text-white transition"
                onClick={() => {
                  showMore();
                }}
              >
                ShowMore
              </button>
            </div>
          </>
        )}

        {visiblecount > 8 && (
          <>
            <div className="flex justify-center items-center gap-4">
              <button
                className="text-xl
               cursor-pointer text-rose-700 font-bold bg-white
                rounded-lg shadow-lg p-5 mb-5 hover:bg-rose-600 hover:text-white transition"
                onClick={() => {
                  showLess();
                }}
              >
                ShowLess
              </button>
            </div>
          </>
        )}
      </div>
    </>
  );
};

export default Productlist;

//  try{
//     const response = await fetch("https://fakestoreapi.com/products");
//         console.log(response);
//         const jsondata =await response.json();
//         console.log(jsondata);
//         setProducts(jsondata);
//   }
//  {loading ?(<p className='text-center text-red-500'>Loading...</p>):()}



// 🧠 What actually happens step-by-step
// 🔹 Initial state
// visiblecount = 8

// 👉 Condition:

// visiblecount > 8 → false

// ➡️ Show Less ❌ hidden

// 🔹 Click Show More
// setVisiblecount(prev => prev + 12)

// 👉 Now:

// visiblecount = 20

// 👉 Condition:

// 20 > 8 → true

// ➡️ Show Less ✅ appears

// 🔹 Click Show Less
// setVisiblecount(8)

// 👉 Now React updates state:

// visiblecount = 8
// 🔹 AFTER state update (important 🔥)

// React re-renders component again:

// visiblecount > 8 → 8 > 8 → false

// ➡️ Show Less ❌ disappears

// 🔥 One-line answer

// 👉 The button click works because it was rendered when condition was true — it disappears only after state updates.

// | Step              | visiblecount | Show Less btn|
// | ----------------- | ------------ | --------- |
// | Initial           | 8            | ❌         |
// | Show More         | 20           | ✅         |
// | Show Less clicked | → set to 8   |           |
// | Re-render         | 8            | ❌         |
// 🎯 Key Concept (VERY IMPORTANT)

// 👉 React works like this:

// Event happens (click)
// State updates
// Component re-renders
// Conditions re-evaluated with new state
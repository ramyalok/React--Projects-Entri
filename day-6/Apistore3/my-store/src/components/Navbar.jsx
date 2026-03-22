import React from "react";

const Navbar = ({setCategory}) => {
 const handleclick=()=>{
alert("You have Sucessfully login!!")
 }

  return (
    <>
      <nav className="bg-rose-500 font-bold text-rose-50 flex items-center justify-between p-5  sticky top-0 z-50">
        <h1 className="text-xl md:text-2xl font-bold">Poorvika Stores</h1>
        <ul className="flex gap-4 md:gap-6 items-center text-sm md:text-lg ">
          <li>
            <a href="#">Home</a>
          </li>
          <li>
            <a href="#">About Us</a>
          </li>
          <li>
            <a href="#">Contact</a>
          </li>
          <li className="relative group ">
            <a href="#">ViewProducts</a>
            <ul
              className="md:absolute md:left-0 md:top-full hidden md:group-hover:block 
             bg-white text-rose-500 rounded shadow-lg w-48 transition-all duration-300  cursor-pointer
            "
            >
              <li
                onClick={() => setCategory("all")}
                className="px-4 py-2 hover:bg-rose-200"
              >
                All Categories
              </li>
              <li
                onClick={() => setCategory("electronics")}
                className="px-4 py-2 hover:bg-rose-200"
              >
                Electronics
              </li>
              <li
                onClick={() => setCategory("jewelery")}
                className="px-4 py-2 hover:bg-rose-200"
              >
                Jewelery
              </li>
              <li
                onClick={() => setCategory("men's clothing")}
                className="px-4 py-2 hover:bg-rose-200"
              >
                Men's Clothing
              </li>
              <li
                onClick={() => setCategory("women's clothing")}
                className="px-4 py-2 hover:bg-rose-200"
              >
                Women's Clothing
              </li>
            </ul>
          </li>
        </ul>
        <button
          className="mt-3 md:mt-0 bg-white text-rose-500 font-bold px-6 py-2 rounded-lg hover:bg-rose-200 hover:text-rose-500 "
          onClick={() => {
            handleclick();
          }}
        >
          Login
        </button>
      </nav>
    </>
  );
};

export default Navbar;

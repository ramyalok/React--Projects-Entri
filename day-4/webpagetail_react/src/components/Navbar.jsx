import React from 'react'

const Navbar = () => {
  return (
    <>
      <nav className="bg-blue-500 text-white flex item-center font-bold justify-between p-5">
        <h1 className="text-xl font-bold mx-2">Poorvika Mobiles </h1>
        <ul className="flex gap-6">
          <li>
            <a>Home</a>
          </li>
          <li>
            <a>About US</a>
          </li>
          <li>
            <a>Contact</a>
          </li>
          <li>
            <a>Product</a>
          </li>
        </ul>
        <button className="bg-white text-blue-600 font-bold px-6 py-2 rounded-lg hover:bg-blue-700 hover:text-white ">
          Login
        </button>
      </nav>
    </>
  );
}

export default Navbar
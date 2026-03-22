import React,{ useState } from 'react'
import './App.css'
 import "@fortawesome/fontawesome-free/css/all.min.css";
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Productlist from './components/Productlist';
import Cart from "./components/Cart";
 
const App = () => {

  const [category, setCategory] = useState("all");
  const [cart, setCart] = useState([]);
  return (
    <>
      <Navbar setCategory={setCategory} />
      <Productlist category={category} cart={cart} setCart={setCart} />
      <Cart cart={cart} setCart={setCart} /> {/* ✅ SHOW CART */}
      <Footer />
    </>
  );
}

export default App
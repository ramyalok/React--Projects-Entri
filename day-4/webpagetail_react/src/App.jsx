import React from 'react'
import './App.css'
import Navbar from './components/Navbar'
import Hero from "./components/Hero"
import Cardsection from "./components/Cardsection"
import Footer from "./components/Footer"
const App = () => {


  return (
    <>
      {/* {" tailwind demo"} */}
       {/* <h1 className='text-3xl underline uppercase'>hi welcome to react _tailwind css</h1> */}
       <Navbar/>
       <Hero/>
       <Cardsection/>
       <Footer/>











    </>
  );
}

export default App
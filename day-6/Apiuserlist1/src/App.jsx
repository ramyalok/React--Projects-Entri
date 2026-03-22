import React from "react";
import "./App.css";
import Navbar from "./components/Navbar";
import Userlist from "./components/Userlist";
const App = () => {
  return (
    <>
      {/* <h1 className='bg-blue-700 text-white text-xl '>testind tailwind </h1> */}
      <Navbar />
      <Userlist/>
    </>
  );
};

export default App;

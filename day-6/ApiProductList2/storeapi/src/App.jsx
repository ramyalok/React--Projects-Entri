import React, { useEffect, useState } from 'react'
import './App.css'
const App = () => {
  const[fake,setFake]=useState([]);
  //want to display data
  useEffect(()=>{
    const fakestore = async () => {
      const response = await fetch("https://fakestoreapi.com/products");
      const jsondata = await response.json();
      // console.log(jsondata);
      setFake(jsondata);
    };
  fakestore();
  },[])
 
// fakestore();


  return (
    <>
      <h2>Fake store api</h2>
      <div className="container">
      {fake.map((item)=>{
        return (
          <div className="box" key={item.id}>
            <div className="content">
              <h5>{item.title}</h5>
              <p>${item.price}</p>
              <p>{item.description}</p>
            </div>
            <img src={item.image} />
          </div>
        );
      } )}

       
      </div>
    </>
  );
}

export default App
// import React from 'react'
import React from "react";
import './App.css' 
 
 import Bootstrapcom from "./Bootstrapcom";
//connect css


const App = () => {
const a1=10;
//const age = prompt("enter ur age");
// if (age > 18) {
//   // alert("eligible");

// } else {
//   //alert("noteligible");
// }
//internal css
const mystyle ={
  backgroundColor:"navy",
  color:"white"
}
  return (
    <>
      <div>App</div>
      <h2>
        JSX stands for JavaScript XML. JSX allows us to write HTML in React. JSX
        makes it easier to write and add HTML in React.
      </h2>
      <p>the value os a1 is {a1}</p>
      {/* <p>the person age is {age}</p> */}
      {/* connecting css 
1.import(external)
2.internal
3.inline*/}

      <h3>iam external css i need to import app.css</h3>
      <h3 style={{ color: "red", backgroundColor: "greenyellow" }}>
        iam inline
      </h3>
      <h3 style={mystyle}>
        IAm internall css and iam method like object const obj='/curlybrace key
        :"value",/'
      </h3>

      {/*to install bootstrap=>npm i bootstrap 
      and import in top*/}
      <Bootstrapcom />

    </>
  );
}

export default App
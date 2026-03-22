import React, { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import {Greet,Greet1} from './Greet'
// importing the class component
 import Classcom from './components/classcom'

//create components in app.jsx like fn  //first letter is capital must
const Navbar = () => {
  return <h1>THis is navigation bar</h1>
};

const Sidebar = () => { 
  return <p>This is sidebar</p>
};

const Maincontent =()=>{
  return <p>Im the main content</p>
};

const Footer= () => {
  return <h1>I'm the footer</h1>;
};

//static component
const Input =()=>{
  return (
    <div> 
      <input type="text"placeholder='enter ur text'/> 
    <br/>
    </div>
  )
}
const Button =()=>{
  return (
    <div> <button type="submit">submit1</button></div>
  )
}

//creating expression in jsx
//type1
const name="entri";
const Element =<h1>hello {name}</h1>;
//type2
const user = {
  fn:"ramya",
  ln:"kannan"
};
const Element1 = <h1>hello {formatName(user)}</h1>;
function formatName(user){
  return user.fn+" "+user.ln;
}
//dynamicallly creating the element 
const element2 =React.createElement('h1',{className:"greet"},"helloworld iam dynamically created ");



function App() {
  

  return (
    <div className="App">
      {/*calling components */}
      <Navbar />
      <Sidebar />
      <Maincontent />
      <Footer />
      {/* reusing the components */}
      <Input /> <Input /> <Input />
      <Button />
      {/* using greet componentas sepearate from outside*/}
      <Greet />
      <Greet1 />
      {/* class component */}
      <Classcom />
      {/* calling a expressions  must use {variable name}*/}
      {Element}
      {Element1}
      {element2}
    </div>
  );
}

export default App;
// create greeet.jsx in new component and import at the top  and caling the components
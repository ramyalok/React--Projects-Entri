import React from "react";
import Greet from "./components/Greet";
 import Greetdestructprops1 from "./components/Greetdestructprops1";

import Welcome from "./components/Welcome";
//state concepts
import Product from "./components/Product";
// counter prg
import Counter from "./components/Count";
//import css
import './App.css'
// destrtct
import Destructprops from "./components/Destructprops";
import Destruct2 from "./components/Destruct2";
// event handling login
import Login from "./components/Login";
import Signup from "./components/Signup";
// construtor //mounting
//import Header from "./components/Header";

//del header
 import Show from "./components/show";

//  counter-usestate-function
import Counterfunction from "./components/counterfunction";
import Counterfunction1 from "./components/Counterfunction1";
import Input from "./components/Input";
import Name from "./components/Name";
import Todo from "./components/Todo";


function App() {
  return (
    <>
      <Greet name="surya" />
      <Greet name="riyaz" />
      <Greet name1="Rajini" lname1="kanth">
        {/* this is chidren */}
        <p>he is a popular actor</p>
      </Greet>
      <Greet name1="kamal" lname1="hasan">
        <p>he is good politician</p>
      </Greet>
      <Greet name1="Rohiti" lname1="kumar">
        <p>famous in styles</p>
      </Greet>

      <Welcome name="arya" lname="hotel" title="chennai">
        <p>iam class children</p>
        <p>Good service</p>
      </Welcome>
      <Welcome name="asiya" lname="map" title="cheny" />
      <Welcome name="aboard" lname="guindy" title="chai" />

      {/* state concepts */}
      <Product />

      {/* counter prg */}
      <div className="App">
        <Counter />
      </div>

      {/* destruct props */}
      <div className="App">
        <Destructprops fname="ramya" lname="kannan" />
        <Destruct2 name="hari" lname="priya" title="mohini" />
        <Greetdestructprops1 name="good" name1="bad" lname1="ugly">
          <p>iam chidren of Greetdestructprops1</p>
        </Greetdestructprops1>
        <Greet fname="apple" lname="juice" />
      </div>

      {/* event handlling */}
      <Login />
      <Signup />
      <Show />
      {/* construtor mounting */}
      {/* <Header />   */}
      {/* /* getderived */}
      {/* <Header favfilm="gilli"/>   */}

      {/* counterfunction in usestate */}
      <Counterfunction />
      <Counterfunction1/>
      <Input/>
      <Name/>
      <Todo/>

    </>
  );
}

export default App;

// Every time <Greet /> runs, everything inside it renders again, including:
// Your code is working, but the reason “hi iam actor” repeats is because of 
// how you placed it in the Greet component.
//Only show that line when name exists.
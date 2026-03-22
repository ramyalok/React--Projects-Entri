import React, { Component } from 'react'

export default class Header extends Component {
  constructor(props) {
    super(props);
    this.state = { favouriteFilm: "RRR" };
  }
  // getderived//it called first before renders
  // static getDerivedStateFromProps(props,state)
  // {
  //   return { favouriteFilm: props.favfilm };
  // }
  //change component updating
  // changefilm = () => {
  //   this.setState({ favouriteFilm: "vaathi" });
  // };
  changefilm = () => {
    this.setState({ favouriteFilm: "final" });
  };

  //return as boolean ,,true na upadate agum(changefilm,componemdidmount) ,false na no update
  shouldComponentUpdate() {
    // return false;//no update
    return true; //get film name
  }
  componentDidMount() {
    setTimeout(() => {
      this.setState({ favouriteFilm: "robot" });
    }, 3000);
  }
  getSnapshotBeforeUpdate(preprops, prevstate) {
    return (document.getElementById("div1").innerHTML =
      "before update " + prevstate.favouriteFilm);
  }
  componentDidUpdate() {
    return (document.getElementById("div2").innerHTML =
      "after update " + this.state.favouriteFilm);
  }
  componentWillUnmount() {
    alert("");
  }
  render() {
    return (
      <>
        <div>Header</div>

        <h3>my favorite film is {this.state.favouriteFilm}</h3>
        <button onClick={() => this.changefilm()}>changefilm</button>
        <div id="div1"></div>
        <div id="div2"></div>
      </>
    );
  }
}     

// 🔹 Explanation
//im tnterview point
//"Constructor in React class components is used to initialize state and bind methods. It runs before the component is mounted.";

// 1. class Header extends Component

// Creates a class component named Header.

// 2. constructor(props)

// Constructor is called when the component is created (mounting stage).

// 3. super(props)

// Required to access this.props inside the class.

// 4. this.state

// this.state = { favouriteFilm: "RRR" };

// Creates a state variable called favouriteFilm.

// 5. Displaying state

// <h3>My favorite film is {this.state.favouriteFilm}</h3>

// React shows the value stored in state.

// 3️⃣ When Constructor Runs

// React Lifecycle (simplified):

// Constructor ⚙️

// Render 🎨

// Component Mounted 🚀

// So here:

// Constructor sets state → "RRR"

// Render displays it on the screen.
// 1️⃣ In App.jsx (This line mounts the component)
// <Header />

// When React sees this line, it will:

// Create the Header component

// Call the constructor()

// Call the render()

// Then the component is mounted to the DOM

// So the mounting is triggered by this line:

// <Header />


// /5️⃣ Simple Interview Answer

// You can say:

// "getDerivedStateFromProps() is a static lifecycle method used to update the state based on changes in props before rendering."

// ✅ Important Note:
// This method is rarely used in modern React because Hooks (useEffect, useState) replaced most of its use cases.

// componentDidMount() in React

// componentDidMount() is a React lifecycle method used in class components.
// It runs after the component is mounted (inserted into the DOM).

// 1️⃣ Syntax
// componentDidMount() {
//   // code runs after component loads
// }
import React, { Component } from "react";

class Welcome extends Component {
  render() {
    return (
      <>
        <h2>class props</h2>
        <h1>
          {console.log(this.props)}
          {this.props.name + " " + this.props.lname} Location at
          {this.props.title}
        </h1>
        <h2>class chidren</h2>
        <p>{this.props.children}</p>
      </>
    );
  }
}

export default Welcome;

// class component use this keyword to acess the data this.props.name
//in function component use prop.name

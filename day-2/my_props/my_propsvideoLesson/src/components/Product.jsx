import React, { Component } from 'react'

  export default class Product extends Component {
constructor(){
    super()
    this.state={order:"click here to place order"};
}
changecontent(){
    this.setState({order:"Ur order has been placed" });
} 


  render() {
    return (
      <div>
        <p>to change the content in h1 while clicking button using of state</p>
        <h1>{this.state.order}</h1>
        <button onClick={()=>this.changecontent()}>order</button>
      </div>
    );
  }
}

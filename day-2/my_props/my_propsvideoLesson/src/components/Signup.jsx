import React, { Component } from 'react'

export default class Signup extends Component {
    signup(){
    console.log("u have signup sucessfully ")
    alert("iam signed")
    }
  render() {
    return (
      <>
        <div>Signup</div>
        <button onClick={()=>this.signup()}>SignUP</button>
      </>
    );
  }
}
//this is class ,not used function
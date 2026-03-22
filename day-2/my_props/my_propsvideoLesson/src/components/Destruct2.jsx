import React, { Component } from 'react'

export default class Destruct2 extends Component {
  render() {
const {name,lname,title} =this.props;


    return (
      <>
        <div>Destruct2</div>
        <h3> my name is {name + "" + lname + "" + title}</h3>
      </>
    );
  }
}

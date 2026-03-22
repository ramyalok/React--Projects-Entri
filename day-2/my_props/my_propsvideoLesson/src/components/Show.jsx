import React, { Component } from "react";
import Header from "./Header";

export default class show extends Component {
  constructor(props) {
    super(props);
    this.state = { show: true };
  }

  delheader = () => {
    this.setState({ show: false });
  };

  render() {
    let myheader;

    if (this.state.show) {
      myheader = <Header />;
    }

    return (
      <div>
        {myheader}
        <button type="button" onClick={this.delheader}>
          Lets unmount
        </button>
      </div>
    );
  }
}

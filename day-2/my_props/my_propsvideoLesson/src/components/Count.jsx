import React, { Component } from 'react'

export default class Counter extends Component {
  constructor() {
    super();
    this.state = { count: 0 };
  }
  increment() {
    this.setState(
      {
        count: this.state.count + 1,
      },

      () => {
        console.log("call back value", this.state.count);
      },
    );
  }

  decrement() {
    this.setState(
      {
        count: this.state.count - 1,
      },

      () => {
        console.log("call back value", this.state.count);
      },
    );
    console.log(this.state.count);
  }

  render() {
    return (
      <div>
        <h1>Count-{this.state.count}</h1>
        <button onClick={() => this.increment()}>Increment</button>
        <button onClick={() => this.decrement()}>Decrement</button>
      </div>
    );
  }
}


// setState() is used in React class components
//  to update the component’s state and re-render the UI.
//State = data stored inside a component that can change.
// React does not allow direct state modification.

// ❌ Wrong way:

// this.state.count = this.state.count + 1;

// React will not re-render the UI.

// ✅ Correct way:

// this.setState({
//   count: this.state.count + 1
// });
// 4️⃣ What is the Callback Function?

// This part:

// () => {
//   console.log("call back value", this.state.count);
// }

// runs after the state is updated.

// Because setState() is asynchronous.

// Example flow:

// Button click
// ↓
// setState() runs
// ↓
// State updates
// ↓
// Callback function executes
// 6️⃣ Important Interview Point

// setState() does two things:

// 1️⃣ Updates state
// 2️⃣ Re-renders the component
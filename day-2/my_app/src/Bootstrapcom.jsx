import React from 'react'
import "bootstrap/dist/css/bootstrap.min.css";


const Bootstrapcom = () => {
  const mystyle = {
    color: "white",
    backgroundColor: "green",
    textAlign: "center",
  };
  const br = {
    display: "block",
    border: "2px solid black",
    padding: "20px",
    textAlign: "center",
  };
 function sample() {
   let t1 = document.getElementById("t1");
   let t2 = document.getElementById("t2");

   let uname = "ramya";
   let password = "12345";

   if (t1.value == uname && t2.value == password) {
     alert("login success");

     t1.value = "";
     t2.value = "";
   } else {
     alert("login denied");
   }
 }
  return (
    <>
      <div style={mystyle}>Bootstrapcom</div>
      <div className="container">
        <h1 className="text-primary">Hello Bootstrap</h1>
        <button className="btn btn-success">Click Me</button>
      </div>
      <div style={br} className="container">
        <button style={br} className="btn btn-primary">
          Primary
        </button>
        <button style={br} className="btn btn-secondary">
          Secondary
        </button>
        <button style={br} className="btn btn-success">
          Success
        </button>
        <button style={br} className="btn btn-danger">
          Danger
        </button>
        <button style={br} className="btn btn-warning">
          Warning
        </button>
        <button style={br} className="btn btn-info">
          Info
        </button>
        <button style={br} className="btn btn-dark">
          Dark
        </button>
      </div>
      {/* login form */}
      <h1>Login form</h1>
      <input type="text" id="t1" placeholder="entter username" /> <br />
      <input type="password" id="t2" placeholder="Enter password" />
      <br />
      <button onClick={sample} className="btn btn-success">login</button>
    </>
  );
}
 
export default Bootstrapcom
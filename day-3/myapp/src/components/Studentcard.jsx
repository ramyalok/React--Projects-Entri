import React from 'react'
import './Studentcard.css'
const Studentcard = (props) => {
  return (
    <>
      <div className="card">
        <div>Studentcard</div>
        <h1>{props.name}</h1>
        <hr />
        <p>course:{props.course}</p>
        <p>Score: {props.score}</p>
        <p>Status:{props.score >= 50 ? "PASS" : "FAIl"}</p>
        {/* The name of the object is props, but you can call it anything you want. */}
      </div>
    </>
  );
}

export default Studentcard
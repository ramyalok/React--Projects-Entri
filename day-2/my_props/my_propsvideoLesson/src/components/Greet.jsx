import React from "react";

const Greet = (props) => {
  return (
    <>
      {props.name && <p>hi iam actor {props.name}</p>}

      {props.name1 && <h2>hello my name is {props.name1} {props.lname1}</h2>}

      {props.children}
    </>
  );
};

// function Greet (props){
//   const {fname,lname}=props;
//   return(
//     <>
//     <h2>my name is {fname}{lname}</h2>
//     </>
//   )
// }
export default Greet;

/// to avoid repeating statement
//This is a conditional rendering technique in 
// React using the AND (&&) operator.
//IF props.name exists → show the paragraph
//IF props.name does not exist → show nothing//surya" && <p>hi iam actor
// surya</p>

//This is called props destructuring (very common in React).
//look greet1.jsx
//we cant assign name for props it throw aa error
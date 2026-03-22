import React from 'react'
 

const Destructprops = ({ fname, lname }) => {
  return (
    <>
      <div>Destructprops</div>
      <h2>My name is {fname + " " + lname}</h2>
    </>
  );
};

export default Destructprops;


// function Greet (props){
//   const {fname,lname}=props;
//   return(
//     <>
//     <h2>my name is {fname}{lname}</h2>
//     </>
//   )
// }
 
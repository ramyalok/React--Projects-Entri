import React from 'react'

const Greetdestructprops1 = ({ name, name1, lname1, children }) => {
  return (
    <>
      {name && <p>Hi I am actor {name}</p>}
      <h1>Hello {name1} {lname1}</h1>
      {children}
    </>
  );
};

 

export default Greetdestructprops1;
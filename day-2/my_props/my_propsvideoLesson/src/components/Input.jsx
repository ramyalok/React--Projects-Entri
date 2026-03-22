import React, { useState } from 'react'

const Input = () => {
 const [input,setInput]= useState("");

 const handlechange=(e)=>{
 setInput(e.target.value)
 }

  return (
    <>
      <input type="text" value={input} onChange={handlechange} />
      <h2>You typed: {input}</h2>
    </>
  );
}

export default Input
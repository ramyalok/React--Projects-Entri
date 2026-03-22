import React, { useState } from 'react'

const Counterfunction1 = () => {
 
    const initialCount = 0;
    const [count,setCount] =useState(initialCount);
  const incrementby3 =()=>{
    for(let i=0;i<3;i++){
        setCount((prev)=>prev + 1)
    }
  }


  return (
    <>
      <h1>Counterfunction in useState</h1>
      count:{count}
      <button onClick={()=>setCount(initialCount)} >Reset</button>
      <button onClick={()=>setCount(count+1)} >Inc</button>
      <button onClick={()=>setCount(count-1)} >Dec</button>

      <button onClick={incrementby3}>Incrementby3</button>
    </>
  );
}

export default Counterfunction1
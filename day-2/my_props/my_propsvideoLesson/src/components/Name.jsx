import React, { useState } from 'react'

const Name = () => {
 const [name,setName]=useState({
    firstname:"",
    middlename:"",
    lastname:"",
 })


  return (
    <>
      <input
        type="text"
        value={name.firstname}
        onChange={(e) => setName({...name, firstname: e.target.value })}
      />
      <input
        type="text"
        value={name.middlename}
        onChange={(e) => setName({...name, middlename: e.target.value })}
      />
      <input
        type="text"
        value={name.lastname}
        onChange={(e) => setName({...name, lastname: e.target.value })}
      />
      <h1>
        {name.firstname}
        {name.middlename}
        {name.lastname}
      </h1>
      <h2>
        {JSON.stringify(name)}
      </h2>
    </>
  );
}

export default Name
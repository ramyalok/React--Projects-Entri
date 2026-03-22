import React from "react";
import { useState } from "react";
import "./form.css";

const Form= () => {
  const [name, setName] = useState("ram");
  const [city, setCity] = useState("");
  const [age, setAge] = useState();

  const handlesub = () => {
    alert(
      `the username is ${name} and user age is ${age} and user living in ${city}`,
    );
    setName("");
    setAge("");
    setCity("");
  };

  return (
    <>
      <form>
        <label>Enter firstNAme:</label>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
        ></input>
        <label>Enter city:</label>
        <input
          type="text"
          value={city}
          onChange={(e) => setCity(e.target.value)}
        ></input>
        <label>Enter age:</label>
        <input
          type="number"
          value={age}
          onChange={(e) => setAge(e.target.value)}
        ></input>

        <button onClick={handlesub}>Register</button>
      </form>
    </>
  );
};

export default Form;
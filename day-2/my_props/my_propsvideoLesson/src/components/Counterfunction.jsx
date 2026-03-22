import React, { useState } from "react";

const Counterfunction = () => {
  const [count1, setCount1] = useState(0);
  const [count2, setCount2] = useState(100);

  return (
    <>
      <h1>Counterfunction in useState</h1>

      <button onClick={() => setCount1(count1 + 1)}>
        count (inc) - {count1}
      </button>

      <button onClick={() => setCount2(count2 - 1)}>
        count (dec) - {count2}
      </button>
    </>
  );
};

export default Counterfunction;

import React from "react";
import Studentcard from "./components/Studentcard";
import Carmultiplevalueprops from "./components/Carmultiplevalueprops";
import Quotegenerator from "./components/Quotegenerator";

const App = () => {
  //multile value are assign  here
  let x = [1998, 2005, 2015];
  let y = { name: "Ford", model: "Mustang" };
  return (
    <>
      <div>studentcard</div>
      {/* number datatype{33} */}
      <Studentcard name="meena" course="FsD" score={90} />
      <Studentcard name="teena" course="DSc" score="10" />
      <Studentcard name="raina" course="Phs" score="50" />

      {/* car multiple values */}
      <Carmultiplevalueprops years={x} carinfo={y} />
      {/* quote generataor */}

      <Quotegenerator/>
    </>
  );
};

export default App;


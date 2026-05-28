import React, { useState } from "react";
import "./App.css";

function App() {
  const [exp, setExp] = useState("");
  const [res, setRes] = useState("");

  const handleClick = (val) => {
    setExp((prev) => prev + val);
  };

  const calculate = () => {
    try {
      let expression = exp
        .replace(/sqrt\(/g, "Math.sqrt(")
        .replace(/sin\((.*?)\)/g, "Math.sin(($1 * Math.PI)/180)")
        .replace(/cos\((.*?)\)/g, "Math.cos(($1 * Math.PI)/180)")
        .replace(/tan\((.*?)\)/g, "Math.tan(($1 * Math.PI)/180)")
        .replace(/\^/g, "**");

      const result = eval(expression);
      setRes(result);
    } catch {
      setRes("Error");
    }
  };

  const clear = () => {
    setExp("");
    setRes("");
  };

  const buttons = [
    "7","8","9","/",
    "4","5","6","*",
    "1","2","3","-",
    "0",".","+","^",
    "(",")",
    "sqrt(","sin(","cos(","tan("
  ];

  return (
    <div className="container">
      <div className="calculator">
        
        <div className="display">
          <div className="expression">{exp || "0"}</div>
          <div className="result">{res !== "" ? "= " + res : ""}</div>
        </div>

        <div className="buttons">  
          {buttons.map((b) => (
            <button key={b} onClick={() => handleClick(b)}>
              {b}
            </button>
          ))}

          <button className="clear" onClick={clear}>C</button>
          <button className="equals" onClick={calculate}>=</button>
        </div>

      </div>
    </div>
  );
}

export default App;
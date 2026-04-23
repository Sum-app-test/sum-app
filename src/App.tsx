import { useState } from "react";
import "./App.css";
import Home from "./home";
import Calculator from "./calculator";

function App() {

  const [showSum, setShowSum] = useState(false);
  const [showCalculator, setShowCalculator] = useState(false);

  const [numberOne, setNumberOne] = useState(0);
  const [numberTwo, setNumberTwo] = useState(0);

  const sum = () => {
    const result = numberOne + numberTwo;
    alert(`The result is ${result}`);
  };


  if (showSum === true) {
    return (
      <div className="container">
        <h2>Sum of Two Numbers</h2>
        <label>Number 1:</label>
        <input type="number" onChange={(e) => setNumberOne(Number(e.target.value))} />
        <br /> <br />
        <label>Number 2:</label>
        <input type="number" onChange={(e) => setNumberTwo(Number(e.target.value))} />
        <br /> <br />
        <button onClick={sum}>Calculate Sum</button>
        <br /> <br />
        <button className="secondary" onClick={() => setShowSum(false)}>Return to Home</button>
      </div>
    );
  }


  if (showCalculator === true) {
    return (
      <div className="container">
        <Calculator onReturn={() => setShowCalculator(false)} />
      </div>
    );
  }


  return (
    <div className="container">
      <Home
        onShowSum={() => setShowSum(true)}
        onShowCalculator={() => setShowCalculator(true)}
      />
    </div>
  );
}

export default App;


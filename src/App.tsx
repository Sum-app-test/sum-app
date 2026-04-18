import { useState } from "react";
import "./App.css";

function App() {
  const [numberOne, setNumberOne] = useState<number>(0);
  const [numberTwo, setNumberTwo] = useState<number>(0);

  const sum = () => {
    const result = numberOne + numberTwo;
    alert(` The result is ${result}`);
  };

  return (
    <>
      <div className="container">
        <h2>Sum of Two Numbers</h2>
        <label>Number 1:</label>
        <input onChange={(e) => setNumberOne(Number(e.target.value))} />
        <br /> <br />
        <label>Number 2:</label>
        <input onChange={(e) => setNumberTwo(Number(e.target.value))} />
        <br /> <br />
        <button onClick={sum}>Calculate Sum</button>
      </div>
    </>
  );
}

export default App;

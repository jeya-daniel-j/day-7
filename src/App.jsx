import { useState } from "react";
import "./App.css";

function App() {
  // state variable for count
  const [count, setCount] = useState(0);

  return (
    <div className="container">
      <h1>React Counter</h1>
      <div className="counter-box">
        <button onClick={() => setCount(count - 1)}>-</button>
        <span>{count}</span>
        <button onClick={() => setCount(count + 1)}>+</button>
      </div>
    </div>
  );
}

export default App;

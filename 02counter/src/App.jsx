import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";

function App() {
  let [count, setCount] = useState(15);
  const addValue = () => {
    // if(count<20)
    setCount((prevCount) => prevCount + 1);
    setCount((prevCount) => prevCount + 1);
    setCount((prevCount) => prevCount + 1);
    setCount((prevCount) => prevCount + 1);
  };
  const removeValue = () => {
    // if(count>0)
    setCount(count - 1);
    setCount(count - 1);
    setCount(count - 1);
    setCount(count - 11);
  };
  return (
    <>
      <h1>Chai aur React</h1>
      <h2>Counter Value: {count}</h2>
      <button onClick={addValue}>Add Value {count}</button>
      <br />
      <button onClick={removeValue}>Remove Value {count}</button>
    </>
  );
}
export default App;

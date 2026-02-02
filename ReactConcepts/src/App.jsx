import Navbar from "./components/Navbar";
import Login from "./Pages/Login";
import Signup from "./Pages/Signup";
import Home from "./Pages/Home";
import About from "./Pages/About";
import Contact from "./Pages/Contact";
import {
  createBrowserRouter,
  createRoutesFromElements,
  Route,
} from "react-router-dom";

// const router = createBrowserRouter(
//   createRoutesFromElements(
//     <Route path="/" element={<Navbar />}>
//       <Route index element={<Home />} />
//       <Route path="/login" element={<Login />} />
//       <Route path="/signup" element={<Signup />} />
//       <Route path="/contact" element={<Contact />} />
//       <Route path="/about" element={<About />} />
//     </Route>
//   )
// );

// export default router;

import React from "react";
import { useSelector, useDispatch } from "react-redux";
import {
  increment,
  decrement,
  incrementByAmount,
} from "./features/counter/counterSlice";
function App() {
  const count = useSelector((state) => state.counter.value);
  const dispatch = useDispatch();
  return (
    <div className="bg-green-600 w-150 flex flex-col gap-y-3 ml-80 mt-30 ">
      <h1 className="ml-60">Counter Value:{count}</h1>
      <button
        className=" bg-blue-500 shadow-2xl"
        onClick={() => dispatch(increment())}
      >
        +
      </button>
      <button
        className=" bg-blue-500 shadow-2xl"
        onClick={() => dispatch(decrement())}
      >
        -
      </button>
      <button
        className=" bg-blue-500 shadow-2xl "
        onClick={() => dispatch(incrementByAmount(5))}
      >
        Increment By Amount
      </button>
    </div>
  );
}

export default App;

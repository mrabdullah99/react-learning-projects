import { useState } from "react"

function App() {
  const [color,setColor]=useState("olive");
  return (
    // outline-none px-4 py-1 rounded-full text-white shadow-lg 
    <div className="h-screen w-full duration-200"
    style={{backgroundColor: color}}>
      <div className="fixed flex wrap justify-center bg-white bottom-12 max-w-fit inset-x-0 mx-auto gap-3 px-3 py-2
        rounded-lg shadow-lg">
        <button className="outline-none px-4 py-1 rounded-full text-white shadow-lg"
        style={{backgroundColor:"red"}} onClick={()=>setColor("red")}> Red </button>
        <button className="outline-none px-4 py-1 rounded-full text-white shadow-lg"
        style={{backgroundColor:"green"}} onClick={()=>setColor("green")}> Green </button>
        <button className="outline-none px-4 py-1 rounded-full text-white shadow-lg"
        style={{backgroundColor:"blue"}} onClick={()=>setColor("blue")}> Blue </button>
        <button className="outline-none px-4 py-1 rounded-full shadow-lg"
        style={{backgroundColor:"pink"}} onClick={()=>setColor("pink")}> Pink </button>
        <button className="outline-none px-4 py-1 rounded-full text-white shadow-lg"
        style={{backgroundColor:"black"}} onClick={()=>setColor("black")}> Black </button>
      </div>
    </div>
  )
}

export default App

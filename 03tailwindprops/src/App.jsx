import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Card from './components/Card'

function App() {
  let myObj={
    userName:"Muhammad Abdullah",
    age:21
  }
  let newArry=[22,33,44]
  return (
    <>      
      {/* <h1 style={{backgroundColor:'Blue' ,color:'yellow'}}>Tailwind 2</h1> */}
      <h1 className='bg-green-400 text-black  rounded-xl mb-4'>Tailwind</h1> 
      <Card userName="ChaiarCode" btnText="click Me!"/>
      <Card userName="Programming" />
    </>
  )
}

export default App

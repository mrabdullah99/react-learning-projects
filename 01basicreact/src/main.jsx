import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'

// function App2(){
//     return(
//       <h2>App2</h2>
//     )
// }
// const reactElement={
//   type: 'a',
//   props: {
//       href:'https://www.google.com',
//       target:'_blank'
//   },
//   children: 'Click me to visit Google'
// }
// const anotherElement=(<a href='https://google.com' target='_blank'>Visit Google</a>)

const reactElement=React.createElement(
  'a',
  {href:'https://google.com',target:'_blank'},
  'click me to visit Google!'
)
ReactDOM.createRoot(document.getElementById('root')).
render(
    <App/>
)


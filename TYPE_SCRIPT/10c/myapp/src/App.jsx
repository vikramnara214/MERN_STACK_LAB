import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const name = "Nara Vikram";
  const marks = 76;
  return(
    <div> 
      <h1>My First React App</h1>
      <p>Name: {name}</p>
      <p>Marks: {marks}</p>
    </div>
  )
  
}

export default App

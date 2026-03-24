import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function Student(props) {
  return(
    <div>
      <p>Name: {props.name}</p>
      <p>Marks: {props.marks}</p>
    </div>
  )
}
function App() {
  const[count, setCount] = useState(0);
  return(
    <div>
      <h1>Props and State Example</h1>
      <Student name="Nara Vikram" marks={76} />
     <h2>Counter: {count}</h2>
     <button onClick={() => setCount(count + 1)}>Increment</button>
     </div>
  );

}
export default App;
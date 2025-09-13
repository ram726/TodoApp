import { useState } from 'react'
import './App.css'
import TodoList from './TodoList'

function App() {
  // Using state for count
  const [count, setCount] = useState(0)

  return (
    <>
      <TodoList />
      <div>
        <p>Count: {count}</p>
        <button onClick={() => setCount(count + 1)}>Increment</button>
      </div>
    </>
  )
}

export default App

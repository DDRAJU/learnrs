import React, { useState } from 'react'

const HookUseState = () => {
 const [count, setCount] = useState(0);
    
 const increment=()=>{
  setCount(count+1);
 }

  const decrement=()=>{
  setCount(count-1);
 }

  return (
    <div>
        <h1>HookUseState</h1>
        
    <div>
      <h1>Count: {count}</h1> {/* Display the current count */}
      <button onClick={increment}>Increment</button> {/* Button to increment */}
      <button onClick={decrement}>Decrement</button> {/* Button to decrement */}
    </div>    
     </div>
  )
}

export default HookUseState
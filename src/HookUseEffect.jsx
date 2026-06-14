import React, { useEffect, useState } from 'react'

const HookUseEffect = () => {

    const [count, setCount] = useState(0);


    useEffect(() => {
    // This function runs after every render
    console.log("Use Effect ...");
    document.title = `Count: ${count}`;
  }, [count]);

  return (
    <div>HookUseEffect

    <div>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>Increment</button>
    </div>

    </div>
  )
}

export default HookUseEffect
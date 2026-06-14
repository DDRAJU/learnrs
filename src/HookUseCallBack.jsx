import React, { useCallback, useState } from 'react'

const HookUseCallBack = () => {
    const [count, setCount] = useState(0);

  console.log("Call back ...1 ");
    const handleClick = useCallback(() => {
        console.log("Call back ...2 ");
    setCount(count + 1);
  }, [count]); // Dependency array


  return (
    <div>HookUseCallBack

        

     <div>
      <p>Count: {count}</p>
      <button onClick={handleClick}>Increment</button>
    </div>

    </div>
  )
}

export default HookUseCallBack
import React, { useMemo, useState } from 'react'


  const expensiveCalculation = (num) => {
  console.log('Performing expensive calculation...');
  // Simulate a heavy computation
  for (let i = 0; i < 1000000000; i++) {
    num += 1;
  }
  return num;
};



const HookUseMemo = () => {

   const [count, setCount] = useState(0);
  const [text, setText] = useState('');

  const expensiveValue = useMemo(() =>expensiveCalculation(count), [count]);


  return (
    <div>
      <h1>useMemo Example</h1>

      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>Increment Count</button>

      <hr />

      <p>Text Input:</p>
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />

      <hr />
       <h1>{text}</h1>
      <h2>Expensive Value: {expensiveValue}</h2>
    </div>
  )
}

export default HookUseMemo
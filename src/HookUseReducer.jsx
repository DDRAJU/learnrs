import React, { useReducer } from 'react'

const HookUseReducer = () => {


    const reducer = (state, action) => {
      switch (action.type) {
        case 'INCREMENT':
          return { count: state.count + 1 };
        case 'DECREMENT':
          return { count: state.count - 1 };
        case 'RESET':
          return { count: 0 };
        default:
          return state;
      }
    };

  const initialState = { count: 0 };

  const [state, dispatch] = useReducer(reducer, initialState);

  return (
    <div>HookUseReducer

      <div>
          <p>Count: {state.count}</p>
          <button onClick={() => dispatch({ type: 'INCREMENT' })}>Increment</button>
          <button onClick={() => dispatch({ type: 'DECREMENT' })}>Decrement</button>
          <button onClick={() => dispatch({ type: 'RESET' })}>Reset</button>
        </div>


    </div>
  )
}

export default HookUseReducer
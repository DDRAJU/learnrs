import React, { useContext } from 'react'
import { UserContext } from './HookUseContext';

const GlobalConextB = () => {

    
    const user = useContext(UserContext); // Consuming the user value

    

  return (
    <div>

      <h3>Component B</h3>
      
          <p> {user}</p>

    </div>
  )
}

export default GlobalConextB
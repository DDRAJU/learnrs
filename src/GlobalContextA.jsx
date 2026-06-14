import React, { useContext } from 'react'
import GlobalConextB from './GlobalConextB'
import { UserContext } from './HookUseContext';

const GlobalContextA = () => {
   const user = useContext(UserContext); 
  return (
    <div>Component A

     {user}
    </div>
  )
}

export default GlobalContextA
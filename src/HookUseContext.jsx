import React, { createContext, useState } from 'react'
import GlobalContextA from './GlobalContextA';
import GlobalConextB from './GlobalConextB';


export const UserContext = createContext();

const HookUseContext = () => {

 const [user, setUser] = useState('John Doe');
     

  return (
    <div>HookUseContext
        
       <UserContext.Provider value={user}>
          <h1>Welcome, {user}!</h1>
          <GlobalContextA/>
          <GlobalConextB/>
        </UserContext.Provider>
    </div>
  )
}

export default HookUseContext
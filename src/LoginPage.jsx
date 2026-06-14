import React, { useState } from 'react'
import { useAuth } from './LoginAuth';

const LoginPage = () => {

     const {login}=useAuth();

     const [name,setName]=useState('');

     console.log(name);

  return (
    <div>

        <div > User Name : <input type="text" name="username" id="username" onChange={(e)=>setName(e.target.value)} value={name}/></div>
        
        <div >  <button onClick={()=>login(name)}>
                    Login
                        </button></div>
    </div>
  )
}

export default LoginPage
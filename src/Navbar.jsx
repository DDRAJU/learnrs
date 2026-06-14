import React from 'react'
import { Link, NavLink } from 'react-router-dom'
import { useAuth } from './LoginAuth';
import NavarCSS from './NavbarCSS.css';

const Navbar = () => {

      const {user,login,logout}=useAuth();
  return (
    <nav className='topnav'>
          <Link to="/">Home</Link>
          <NavLink to="/about">About</NavLink>
          <NavLink to="/dashboard">Dashboard</NavLink>

         {user ? <NavLink to="/" onClick={logout}>LogOut</NavLink>:<NavLink to="/login">Login</NavLink>
         }
        </nav>
  )
}

export default Navbar 
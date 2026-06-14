import React, { useContext, useState } from 'react'
import HomePage from './HomePage'
import LoginPage from './LoginPage'
import NDasahboard from './NDasahboard'
import LogoutPage from './LogoutPage'
import { Link, Route, BrowserRouter as Router, Routes, useNavigate } from 'react-router-dom'
import { UserContext } from './HookUseContext'



const RouteNavigation = () => {

    // const isLoggedin = useContext(UserContext); 
    
     const isLoggedin=true;
      console.log("isLoggedin"+isLoggedin);

  return (
     <Router>
      <nav>
        <Link to="/">Home</Link> | 
        <Link to="/dashboard">Dashboard</Link> | 
        <Link to="/logout">Logout</Link>
        
      </nav>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<LoginPage />} />
        {/* Protected route - you'd typically add authentication logic here */}
        <Route path="/dashboard" element={<NDasahboard />} /> 
        <Route path="/logout" element={<LogoutPage />} />
      </Routes>
    </Router>
  )
}

export default RouteNavigation
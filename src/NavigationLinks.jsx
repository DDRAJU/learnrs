import React from 'react'

import { AuthProvider, useAuth } from './LoginAuth'
import {Link, NavLink, Route, BrowserRouter as Router, Routes } from 'react-router-dom';
import AboutPage from './AboutPage';
import HomePage from './HomePage';
import LoginPage from './LoginPage';
import DashboardPage from './DashboardPage';
import Link1 from './Link1';
import { Link2 } from './Link2';
import Link3 from './Link3';


const NavigationLinks = () => {

  const {user,login,logout}=useAuth();

  console.log("----"+user);
  return (
  <>


     <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
          <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/login" element={<LoginPage />} />

           <Route path="/profile" element={<Link1 />} />
            <Route path="/contact" element={<Link2 />} />
            <Route path="/help" element={<Link3 />} />
        
      </Routes>
    </>
  )
}

export default NavigationLinks
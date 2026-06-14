import { createContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import RouteNavigation from "./RouteNavigation";

 export const UserContext = createContext();
 
 

const LogoutPage = () => {
  const navigate = useNavigate();
 

  useEffect(() => {
    // Clear any stored authentication tokens or user data
    localStorage.clear(); 
    // You might also dispatch a Redux action to clear user state here
console.log(" Log Out ... ");

    // Redirect to the login page
    navigate('/login', { replace: true }); // 'replace: true' prevents going back to the protected route
  }, [navigate]); // Dependency array ensures effect runs when navigate changes (though it's stable)

  return (
    <div>
      <p>Logging out...</p>

        
      
    </div>
  );
};

export default LogoutPage;
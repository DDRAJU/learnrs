import { Link, Route, BrowserRouter as Router, Routes, useNavigate } from "react-router-dom";
import Dashboard from "./Dashboard";
import { Login } from "./Login";
import Notfound from "./Notfound";
import PrivateRoute from "./PrivateRoute";
import Profile from "./Profile";
import PublicRoute from "./PublicRoute";
import Register from "./Register";
import LogoutButton from "./Logout";
import { useState } from "react";

function MainPublicPrivate() {
// const { isAuthenticated } = useAuth(); // Assuming you have an authentication context
   const [isAuthenticated,setIsAuthenticated]=useState(true);
   //const [isLoggedIn, setIsLoggedIn] = useState(true); 
    
   
      return (

        <Router>

            <nav>
            <Link to="/login">Login</Link> | <Link to="/register">Register</Link> | 

            <Link to="/dashboard">Dashboard</Link> | <Link to="profile">Profile</Link>
            
         
            
            
        </nav>
           <Routes>
          <Route element={<PrivateRoute isAuthenticated={isAuthenticated} />}>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/profile" element={<Profile />} />
          </Route>

          <Route element={<PublicRoute isAuthenticated={isAuthenticated} />}>
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
          </Route>

          <Route path="*" element={<Notfound />} /> {/* Handle 404 */}
        </Routes>

        </Router>  
      )
    }
    export default MainPublicPrivate
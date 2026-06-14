import { Link, Route, BrowserRouter as Router, Routes } from "react-router-dom";
import NavAbout from "./NavAbout";
import NavHome from "./NavHome";
import NavContact from "./NavContact";
import NavHelp from "./NavHelp";

function RouteNagationLinks() {


      return (
        <Router>
          <nav>
            <Link to="/home">Home</Link> | <Link to="/about">About</Link> | 
            <Link to="/contact">Contact</Link> | <Link to="/help">Help</Link> | 

          </nav>
          <Routes>
            <Route path="/home" element={<NavHome/>} />
            <Route path="/about" element={<NavAbout />} />
             <Route path="/contact" element={<NavContact />} />
              <Route path="/help" element={<NavHelp/>} />

            
          </Routes>
        </Router>
      );
    }

    export default RouteNagationLinks;
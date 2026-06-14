import React from 'react'
import Sidebar from './Sidebar'
import Link1CSS from './Link1CSS.css';
import Table from './Table';
import "./styles.css";
import MyPaginatedSearchComponent from './MyPaginatedSearchComponent';
import SearchablePaginatedList from './MyPaginatedSearchComponent';
const Link1 = () => {
  return (
    <div className="records-container">
    
    <Sidebar />
    
     <div> Profile Information ...
       <div class="heading">Campaign List</div>
     
     <SearchablePaginatedList/>
    
    </div>
      
      
      
       </div>

   
    
  )
}

export default Link1
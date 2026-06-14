import React from 'react';
import { NavLink } from 'react-router-dom';
import { SidebarData } from './SidebarData';
import SidebarCSS from './SidebarCSS.css';
function Sidebar() {
  return (
    <nav className="sidebar">
      <ul className="sidebar-list">
        {SidebarData.map((item, index) => (
          <li key={index} className="sidebar-row">
            <NavLink to={item.link} activeClassName="active-link">
              <div className="icon">{item.icon}</div>
              <div className="title">{item.title}</div>
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default Sidebar;
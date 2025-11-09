import React from "react";
import { NavLink } from "react-router-dom";
import "./navigation.css";

export default function Navigation() {
  return (
    <nav className="navbar">
     
      <ul className="nav-links">
        <li>
          <NavLink to="/" className="nav-item" end>
            Home
          </NavLink>
        </li>
        <li>
          <NavLink to="/dashboard" className="nav-item">
            Dashboard
          </NavLink>
        </li>
        <li>
          <NavLink to="/products" className="nav-item">
            Products
          </NavLink>
        </li>
        <li>
          <NavLink to="/state" className="nav-item">
            useState
          </NavLink>
          <NavLink to="/effect" className="nav-item">
            useEffect
          </NavLink>
          <NavLink to="/context" className="nav-item">
            useContext
          </NavLink>
          <NavLink to="/ref" className="nav-item">
            useRef
          </NavLink>

        </li>

      </ul>
    </nav>
  );
}

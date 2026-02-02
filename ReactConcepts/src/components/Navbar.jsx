import React from "react";
import { NavLink, Outlet } from "react-router-dom";
function Navbar() {
  return (
    <div>
      <nav className="bg-green-400 flex justify-evenly p-2">
        <NavLink to="/">Home</NavLink>
        <NavLink to="/login">login</NavLink>
        <NavLink to="/signup">signup</NavLink>
        <NavLink to="/contact">contact</NavLink>
        <NavLink to="/about">about</NavLink>
      </nav>
      <Outlet />
    </div>
  );
}

export default Navbar;

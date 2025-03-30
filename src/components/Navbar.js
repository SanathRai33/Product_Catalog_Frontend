import React from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa"; 
import './Navbar.css';

const Navbar = () => {
  const navigate = useNavigate();

  const goBack = () => {
    navigate(-1);
  };

  const goForward = () => {
    navigate(1);
  };

  return (
    <div className="container">
      <button onClick={goBack} className="nav-icon-button">
        <FaArrowLeft /> {/* Back Icon */}
      </button>
      <button onClick={goForward} className="nav-icon-button">
        <FaArrowRight /> {/* Forward Icon */}
      </button>
      <NavLink to="/Home">Home</NavLink>
      <NavLink to="/User">Products</NavLink>
      <NavLink to="/Admin">Admin</NavLink>
      <NavLink to="/About">AboutUs</NavLink>
    </div>
  );
};

export default Navbar;

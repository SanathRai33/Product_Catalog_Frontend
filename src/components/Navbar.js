
import React, { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import {
  FaArrowLeft,
  FaArrowRight,
  FaBars,
  FaTimes,
  FaLeaf,
} from "react-icons/fa";
import "./Navbar.css";

const Navbar = () => {
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  const navItems = [
    { name: "Home", path: "/home" },
    { name: "Products", path: "/products" },
    // { name: "Admin", path: "/Admin" },
    { name: "About Us", path: "/about" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <header className="navbar-wrapper">
      <nav className="navbar">
        <NavLink to="/home" className="nav-brand" onClick={closeMenu}>
          <span className="brand-icon">
            <FaLeaf />
          </span>

          <span className="brand-content">
            <span className="brand-name">HERBAL</span>
            <span className="brand-tagline">Nature's Goodness</span>
          </span>
        </NavLink>

        <div className={`nav-links ${menuOpen ? "open" : ""}`}>
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              onClick={closeMenu}
              className={({ isActive }) =>
                `nav-link ${isActive ? "active" : ""}`
              }
            >
              {item.name}
            </NavLink>
          ))}

          <div className="mobile-nav-controls">
            <button
              onClick={() => {
                navigate(-1);
                closeMenu();
              }}
              aria-label="Go back"
            >
              <FaArrowLeft />
              Back
            </button>

            <button
              onClick={() => {
                navigate(1);
                closeMenu();
              }}
              aria-label="Go forward"
            >
              Forward
              <FaArrowRight />
            </button>
          </div>
        </div>

        <div className="nav-actions">
          <button
            className="nav-history-button"
            onClick={() => navigate(-1)}
            aria-label="Go back"
            title="Go back"
          >
            <FaArrowLeft />
          </button>

          <button
            className="nav-history-button"
            onClick={() => navigate(1)}
            aria-label="Go forward"
            title="Go forward"
          >
            <FaArrowRight />
          </button>

          <button
            className="hamburger-button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={menuOpen}
            aria-controls="main-navigation"
          >
            {menuOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;

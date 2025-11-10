import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "./Navbar.css";
import logo from "../../images/logo.png"; // replace with your logo path
import { FaBars, FaTimes } from "react-icons/fa"; // for toggle icons

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <nav className="custom-navbar navbar navbar-expand-lg my-3 py-2">
      <div className="container-fluid inner-navbar d-flex justify-content-between align-items-center">
        {/* Logo */}
        <a href="#home" className="navbar-brand d-flex align-items-center">
          <img src={logo} alt="JAD Logo" className="navbar-logo" />
        </a>

        {/* Toggle Button (visible on small screens) */}
        <button
          className="navbar-toggler border-0"
          type="button"
          onClick={toggleMenu}
        >
          {isOpen ? (
            <FaTimes size={24} color="#000" />
          ) : (
            <FaBars size={24} color="#000" />
          )}
        </button>

        {/* Menu Links */}
        <div
          className={`collapse navbar-collapse ${isOpen ? "show" : ""}`}
          id="navbarNav"
        >
          <ul className="navbar-nav ms-auto text-center">
            <li className="nav-item">
              <a href="#home" className="nav-link">
                HOME
              </a>
            </li>
            <li className="nav-item">
              <a href="#projects" className="nav-link">
                PROJECTS
              </a>
            </li>
            <li className="nav-item">
              <a href="#contact" className="nav-link">
                CONTACT US
              </a>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;

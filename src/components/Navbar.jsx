// src/components/Navbar.jsx

import React, { useState } from 'react';
import './Navbar.css';

function Navbar() {
  // This state controls the mobile menu (open or closed)
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="navbar">
      <div className="nav-logo">MyWebsite</div>
      
      {/* This className changes when the menu is open */}
      <div className={`nav-items ${isOpen ? 'open' : ''}`}>
        <a href="#home">Home</a>
        <a href="#about">About</a>
        <a href="#contact">Contact</a>
      </div>

      {/* The button to toggle the menu */}
      <div
        className={`nav-toggle ${isOpen ? 'open' : ''}`}
        onClick={() => setIsOpen(!isOpen)} // This toggles the state
      >
        <span></span>
        <span></span>
        <span></span>
      </div>
    </nav>
  );
}

export default Navbar;
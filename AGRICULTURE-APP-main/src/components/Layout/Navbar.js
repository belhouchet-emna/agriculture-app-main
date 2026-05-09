import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './Navbar.css'; // Ensure this is the correct path to your CSS file

const Navbar = ({ logout }) => {
  const [isMobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Toggle hamburger menu visibility
  const toggleMenu = () => {
    setMobileMenuOpen(!isMobileMenuOpen);
  };

  // Handle logout
  const handleLogout = () => {
    logout(); // Trigger the logout function
  };

  return (
    <nav className="navbar">
      <div className="navbar-logo">
        <Link to="/">My App</Link>
      </div>

      {/* Hamburger for mobile */}
      <div className="hamburger" onClick={toggleMenu}>
        <span></span>
        <span></span>
        <span></span>
      </div>

      {/* Navigation Links */}
      <div className={`nav-links ${isMobileMenuOpen ? 'active' : ''}`}>
        <Link to="/">Home</Link>
        <Link to="/system">System</Link>
        <Link to="/system-ai">System AI</Link>
        <Link to="/about">About</Link>

        {/* Logout Button */}
        <button className="logout-btn" onClick={handleLogout}>Logout</button>
      </div>
    </nav>
  );
};

export default Navbar;

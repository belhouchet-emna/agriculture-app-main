// components/Layout/Footer.js
import React from 'react';
import './Footer.css';
import logo from '../../assets/issat.png'; // adjust path to your logo

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-left">
        <img src={logo} alt="Logo" className="footer-logo" />
      </div>
      <div className="footer-center">
        <p>App developed by Amna Blhouchat</p>
      </div>
      <div className="footer-right">
        <p>© {new Date().getFullYear()} My IoT App. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;

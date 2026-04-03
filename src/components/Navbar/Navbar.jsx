import React from 'react';
import { Menu } from 'lucide-react';
import './Navbar.css';

const Navbar = () => {
  return (
    <nav className="navbar container">
      <div className="navbar-logo">
        Elementum
      </div>
      <div className="navbar-links">
        <a href="#home">Home</a>
        <a href="#about">About</a>
        <a href="#services">Services</a>
        <a href="#career">Career</a>
        <a href="#blog">Blog</a>
      </div>
      <button className="navbar-menu-btn" aria-label="Menu">
        <Menu size={24} />
      </button>
    </nav>
  );
};

export default Navbar;

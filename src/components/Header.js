import React from 'react';
import { Link } from 'react-router-dom';
import './Header.css';
import { useScroll } from '../ScrollContext'; // Import the useScroll hook
import logo from './logo.JPG'; // Assuming the logo image is in the src directory

function Header() {
  const { scrollToAboutUs, scrollToContactUs } = useScroll(); // Get scroll functions from context

  return (
    <div className="header-container">
      <div className="header">
        <a href="#" className="logo">
          <img src={logo} alt="Virasat Logo" />
          Virasat
        </a>

        {/* Search Bar */}
        <div className="search-bar">
          <input type="text" placeholder="Search" />
          <button>🔍</button>
        </div>

        {/* Icons */}
        <div className="icons">
          <Link to="/cart" style={{ color: '#ffffff' }}>🛒</Link>
          <Link to="/Wishlist" style={{ color: '#ffffff' }}>❤</Link>
          <Link to="/login" style={{ color: '#ffffff' }}>👤</Link> {/* Redirects to login page */}
        </div>
      </div>

      {/* Navbar Links */}
      <nav className="navbar">
        <a href="#" onClick={(e) => { e.preventDefault(); scrollToAboutUs(); }}>About</a> {/* Trigger scroll */}
        <Link to="/artists">Artists</Link>
        <Link to="/gallery">Gallery</Link>
        <Link to="/shopping">Shop</Link>
        <Link to="/events">Events</Link>
        <Link to="/blog">Blog</Link>
        <Link to="/Reviews">Reviews</Link>
        <a href="#" onClick={(e) => { e.preventDefault(); scrollToContactUs(); }}>Contact Us</a> {/* Scrolls to Contact Us */}
      </nav>
    </div>
  );
}

export default Header;




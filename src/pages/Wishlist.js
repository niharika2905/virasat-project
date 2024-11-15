import React from 'react';
import { Link } from 'react-router-dom';
import './Wishlist.css';

// Import images
import bharatMataImage from './image.png';
import peacockImage from './Gond-Painting-Sahdev-01.jpg';

const Wishlist = () => {
  return (
    <main className="wishlist-content">
      <div className="wishlist-header">
        <h2 className="wishlist-title">WISH LIST</h2>
        <input type="text" placeholder="Search this list" className="list-search" />
        <span className="sort-filter">Sort and filter ▼</span>
      </div>

      <div className="wishlist-items">
        <div className="item">
          <img
            src={bharatMataImage}
            alt="Bharat Mata"
            className="item-image"
          />
          <div className="item-info">
            <h3>"Bharat Mata" by Abanindranath Tagore by Rajasthan Artworks</h3>
            <p>Rs. 12345</p>
            <div className="rating">
              <span className="star">&#9733; &#9733; &#9733; &#9733; &#9733;</span>
              <span className="rating-count">1234</span>
            </div>
            <p className="date">Item added to list on 03/01/2020</p>
          </div>
          <div className="item-actions">
            <Link to="/cart" className="action-icon">🛒</Link> {/* Cart icon */}
            <Link to="/remove" className="action-icon">🗑️</Link> {/* Trash icon */}
          </div>
        </div>

        <div className="item">
          <img
            src={peacockImage}
            alt="Peacock"
            className="item-image"
          />
          <div className="item-info">
            <h3>"Enchanting Peacock Duo” by Handcrafted Gond Arts</h3>
            <p>Rs. 98675</p>
            <div className="rating">
              <span className="star">&#9733; &#9733; &#9733; &#9733; &#9733;</span>
              <span className="rating-count">9876</span>
            </div>
            <p className="date">Item added to list on 06/07/2023</p>
          </div>
          <div className="item-actions">
            <Link to="/cart" className="action-icon">🛒</Link> {/* Cart icon */}
            <Link to="/remove" className="action-icon">🗑️</Link> {/* Trash icon */}
          </div>
        </div>

        {/* Add more items here in similar structure */}
      </div>

      <aside className="subtotal-bar">
        <p>Subtotal</p>
        <p>Rs. 125345</p>
        {/* Thumbnail Images */}
        <div className="thumbnails">
          <img
            src={bharatMataImage}
            alt="Bharat Mata Thumbnail"
            className="thumbnail"
          />
          <img
            src={peacockImage}
            alt="Peacock Thumbnail"
            className="thumbnail"
          />
        </div>
      </aside>
    </main>
  );
};

export default Wishlist;

import React from 'react';
import './Shopping.css';
import ChittaraImage from '../components/Chittara1.jpeg.webp';
import PhadImage from '../components/phad.jpeg';
import MadhubaniImage from '../components/madhubani.jpeg';


function MainContent() {
  return (
    <div className="main-content">
      {/* Filter Section */}
      <aside className="filter-section">
        <h2>Filter By</h2>
        <label htmlFor="category">Category</label>
        <select id="category">
          <option value="all">All</option>
          <option value="paintings">Paintings</option>
          <option value="sculptures">Sculptures</option>
          <option value="crafts">Crafts</option>
        </select>

        <label htmlFor="price">Price Range</label>
        <input type="range" id="price" min="500" max="20000" step="500" />
        <span>₹500 - ₹20000</span>

        <label htmlFor="rating">Rating</label>
        <select id="rating">
          <option value="all">All Ratings</option>
          <option value="4">4 Stars & Up</option>
          <option value="3">3 Stars & Up</option>
          <option value="2">2 Stars & Up</option>
          <option value="1">1 Star & Up</option>
        </select>
      </aside>

      {/* Shopping Section */}
      <section className="shopping-section">
        <div className="product-card">
        <img src={ChittaraImage} alt="Chittara Art" />
          <h3>Handcrafted Vastra Chittara Art</h3>
          <p>Rs.1499</p>
          <div className="rating">⭐⭐⭐⭐⭐ 125</div>
        </div>
        <div className="product-card">
        <img src={PhadImage} alt="Phad Painting" />
          <h3>Rajasthani Traditional Phad Painting</h3>
          <p>Rs.15799</p>
          <div className="rating">⭐⭐⭐⭐⭐ 875</div>
        </div>
        <div className="product-card">
        <img src={MadhubaniImage} alt="Madhubani Painting" />
          <h3>Madhubani Folk Art</h3>
          <p>Rs.999</p>
          <div className="rating">⭐⭐⭐⭐ 200</div>
        </div>
      </section>
    </div>
  );
}

export default MainContent;
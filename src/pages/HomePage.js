import React, { useState, useEffect, useRef } from 'react';
import { useScroll } from '../ScrollContext'; // Import the useScroll hook
import './HomePage.css';
import bgImage from './pic 9.jpg'; // Replace with the actual path to your image
import MapComponent from './MapComponent'; // Import the map component

function HomePage() {
  const { aboutUsRef, contactUsRef } = useScroll(); // Use references from context
  const [showMap, setShowMap] = useState(false); // Map visibility state
  const [selectedState, setSelectedState] = useState(''); // Selected state for the map
  const mapSectionRef = useRef(null); // Reference to the map section for scroll detection

  // Scroll detection logic
  const handleScroll = () => {
    if (!mapSectionRef.current) return;

    const mapSectionTop = mapSectionRef.current.getBoundingClientRect().top;
    const windowHeight = window.innerHeight;

    // If the map section is 80% visible in the viewport, display the map
    if (mapSectionTop <= windowHeight * 0.8) {
      setShowMap(true);
    } else {
      setShowMap(false); // Hide the map if the section is out of view
    }
  };

  useEffect(() => {
    window.addEventListener('scroll', handleScroll);

    // Cleanup the scroll event listener
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <div>
      {/* Hero Section */}
      <section className="hero" style={{ backgroundImage: `url(${bgImage})` }}>
        <div className="hero-text">Reviving India's Lost Heritage</div>
      </section>

      {/* About Us Section */}
      <div ref={aboutUsRef} className="about-us-section" id="about-us">
        <h2>ABOUT US</h2>
        <p>
          Welcome to <strong>Viraasat</strong>, a platform dedicated to reviving and preserving India’s rich cultural heritage and traditional art forms. Our mission is to bring to light the beautiful, often overlooked, crafts that tell the story of India’s diverse history and skilled artisans. From intricate handlooms to unique woodwork, from delicate pottery to exquisite paintings, these crafts are not only treasures but also symbols of identity for many communities across India.
        </p>
        <p>
          At Viraasat, we believe in the power of art to connect people and preserve tradition. Our platform enables you to discover these lost and dying art forms, providing insights into their history, techniques, and significance. More than just a showcase, Viraasat is a marketplace where you can purchase custom-made pieces crafted by local artisans, helping to sustain their livelihoods and promote their crafts.
        </p>
        <p>
          We also offer a range of ways to get involved. Join us for hands-on workshops led by master artisans, where you can learn these ancient techniques. You can also make a difference by contributing to our donation initiatives, which support the artisans and help fund programs to keep these art forms alive.
        </p>
        <p>
          Whether you’re a curious learner, an art enthusiast, or someone looking to make a positive impact, <strong>Viraasat</strong> welcomes you to explore, connect, and become a part of India’s living heritage. Together, we can help revive and sustain these priceless art forms, ensuring they continue to inspire future generations.
        </p>
      </div>

      {/* Map Section */}
      <div ref={mapSectionRef} className={`map-section ${showMap ? 'show-map' : ''}`}>
        <h2>Interactive India Map</h2>
        <p>Selected State: {selectedState}</p> {/* Display selected state */}
        {showMap && (
          <MapComponent 
            setSelectedState={setSelectedState} // Pass setSelectedState as prop to MapComponent
          />
        )}
      </div>

      {/* Contact Us Section */}
      {/* Contact Us Section */}
<div ref={contactUsRef} className="contact-us-section">
  <h3>CONTACT US:</h3>
  <div className="contact-details">
    <div className="contact-item">
      📧 {/* Envelope Emoji */}
      <a href="mailto:virasat@gmail.com" style={{ color: '#ffffff' }}>virasat@gmail.com</a>
    </div>
    <div className="contact-item">
      📷 {/* Camera Emoji (representing Instagram) */}
      <a href="https://www.instagram.com/virasat.official" target="_blank" rel="noopener noreferrer" style={{ color: '#ffffff' }}>
        virasat.official
      </a>
    </div>
    <div className="contact-item">
      📞 {/* Telephone Emoji */}
      <a href="tel:+915896589068" style={{ color: '#ffffff' }}>+91 5896589068</a>
    </div>
  </div>
</div>

    </div>
  );
}

export default HomePage;








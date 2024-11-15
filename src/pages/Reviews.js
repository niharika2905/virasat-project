import React from 'react';
import './Reviews.css'; // Assuming you have a CSS file for styling

const Reviews = () => {
  return (
    <main>
      <section className="reviews">
        <h2>REVIEWS</h2>
        <div className="review-grid">
          <div className="review">
            <p className="quote">“</p>
            <h3>Seamless Experience</h3>
            <p>Recently ordered a Madhubani from a local artist from Jaipur! No issues faced. Learnt so much about Indian art too</p>
            <p className="quote">”</p>
            <p className="author">Anjali - Mumbai</p>
          </div>
          <div className="review">
            <p className="quote">“</p>
            <h3>Best purchase ever!</h3>
            <p>Loved the painting! Totally genuine. Very happy</p>
            <p className="quote">”</p>
            <p className="author">Navya - Bangalore</p>
          </div>
          <div className="review">
            <p className="quote">“</p>
            <h3>Course was super fun!!!</h3>
            <p>Enrolled for a one-month course at Virasat. Best thing I've spent money on :)</p>
            <p className="quote">”</p>
            <p className="author">Neha - Kolkata</p>
          </div>
        </div>
        <a href="#" className="see-more">SEE MORE</a>
      </section>
    </main>
  );
};

export default Reviews;
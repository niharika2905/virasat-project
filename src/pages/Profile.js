import React from 'react';
import './Profile.css'; // Assuming you have a CSS file for styling

const CreativeProfile = () => {
  return (
    <div className="profile-container">
      <h1>Your Creative Profile</h1>
      <div className="profile-content">
        <div className="profile-image-section">
          <div className="profile-image">
            <div className="camera-icon">📷</div>
          </div>
          <small style={{ color: '#666', textAlign: 'center' }}>Click to upload photo</small>
        </div>

        <div className="profile-form">
          <div className="form-group">
            <label htmlFor="name">Your Name</label>
            <input type="text" id="name" name="name" placeholder="Type your full name here..." />
          </div>

          <div className="form-group">
            <label htmlFor="age">Age</label>
            <input type="number" id="age" name="age" placeholder="Enter your age..." />
          </div>

          <div className="form-group">
            <label htmlFor="gender">Gender</label>
            <div className="select-wrapper">
              <select id="gender" name="gender">
                <option value="" disabled selected>Select your gender...</option>
                <option value="male">Male</option>
                <option value="female">Female</option>
                <option value="other">Other</option>
              </select>
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="country">Country</label>
            <div className="select-wrapper">
              <select id="country" name="country">
                <option value="" disabled selected>Select your country...</option>
                <option value="india">India</option>
                <option value="usa">United States</option>
                <option value="uk">United Kingdom</option>
                <option value="canada">Canada</option>
                <option value="australia">Australia</option>
              </select>
            </div>
          </div>

          <div className="form-group skills-section">
            <label htmlFor="skills">Artistic Skills</label>
            <textarea 
              id="skills" 
              name="skills" 
              className="skills-input" 
              placeholder={`Describe your artistic skills and experience...\nExample: Traditional painting, Digital art, Sculpture, etc.`}
            ></textarea>
          </div>

          <button className="edit-button">
            Save Changes
          </button>
        </div>
      </div>
    </div>
  );
};

export default CreativeProfile;
import React, { useState } from 'react';
import './LoginPage.css';

const AuthPage = () => {
  const [isLogin, setIsLogin] = useState(true); // Toggle between login and sign-up

  // Form states
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleAuth = (event) => {
    event.preventDefault();
    if (isLogin) {
      // Login logic
      console.log('Logging in with:', { email, password });
    } else {
      // Sign-up logic
      console.log('Signing up with:', { name, email, password });
    }
  };

  return (
    <div className="auth-container">
      <h2>{isLogin ? 'Login' : 'Sign Up'}</h2>
      <form onSubmit={handleAuth}>
        {!isLogin && (
          <div className="form-group">
            <label htmlFor="name">Full Name</label>
            <input
              type="text"
              id="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>
        )}
        <div className="form-group">
          <label htmlFor="email">Email</label>
          <input
            type="email"
            id="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="password">Password</label>
          <input
            type="password"
            id="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>
        <button type="submit" className="auth-button">
          {isLogin ? 'Login' : 'Sign Up'}
        </button>
      </form>
      <p className="toggle-link">
        {isLogin ? (
          <>
            Don’t have an account?{' '}
            <span onClick={() => setIsLogin(false)}>Sign Up</span>
          </>
        ) : (
          <>
            Already have an account?{' '}
            <span onClick={() => setIsLogin(true)}>Login</span>
          </>
        )}
      </p>
    </div>
  );
};

export default AuthPage;


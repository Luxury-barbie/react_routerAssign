import React from 'react'
import { Link } from 'react-router-dom'


const Homepage = () => {
  return (
    <div className="landing-container">
      
      <header className="hero">
        <h1>Welcome to MyApp</h1>
        <p className="subtitle">Your modern solution for seamless account management</p>
        <div className="cta-buttons">
          <Link to="/" className="btn primary">Get Started</Link>
          <Link to="/login" className="btn secondary">Login</Link>
        </div>
      </header>

      
      <section className="features">
        <div className="feature-card">
          <h3>🔒 Secure</h3>
          <p>Your data is safe with industry-standard encryption.</p>
        </div>
        <div className="feature-card">
          <h3>⚡ Fast</h3>
          <p>Enjoy a smooth, modern, and responsive experience.</p>
        </div>
        <div className="feature-card">
          <h3>📱 Accessible</h3>
          <p>Works seamlessly across all your devices.</p>
        </div>
      </section>

      
      <footer className="footer">
        <p>© {new Date().getFullYear()} MyApp. All rights reserved.</p>
        <div className="footer-links">
          <Link to="/">About</Link>
          <Link to="/">Contact</Link>
          <Link to="/">Privacy</Link>
        </div>
      </footer>
    </div>
  )
}

export default Homepage;

import React from 'react';
import '../styles/Hero.css';

const Hero = () => {
  return (
    <section className="hero" id="home">
      <div className="hero-container">
        <div className="hero-content">
          <h1 className="hero-title">Welcome to Our Portfolio</h1>
          <p className="hero-subtitle">
            Innovative Solutions for Modern Business Challenges
          </p>
          <div className="hero-description">
            We deliver cutting-edge digital solutions that transform your business 
            and drive growth in the competitive market.
          </div>
          <div className="hero-buttons">
            <button className="btn btn-primary">Get Started</button>
            <button className="btn btn-secondary">Learn More</button>
          </div>
        </div>
        
        <div className="hero-image">
          <div className="hero-illustration">
            <div className="shape shape-1"></div>
            <div className="shape shape-2"></div>
            <div className="shape shape-3"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;

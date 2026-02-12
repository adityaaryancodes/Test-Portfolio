import React from 'react';
import '../styles/About.css';

const About = () => {
  const stats = [
    { number: '50+', label: 'Projects Completed' },
    { number: '30+', label: 'Team Members' },
    { number: '15+', label: 'Years Experience' },
    { number: '100%', label: 'Client Satisfaction' }
  ];

  return (
    <section className="about" id="about">
      <div className="about-container">
        <div className="section-header">
          <h2>About Us</h2>
          <p>Who we are and what drives us</p>
        </div>

        <div className="about-content">
          <div className="about-text">
            <h3>Building Digital Excellence</h3>
            <p>
              We are a team of passionate professionals dedicated to delivering 
              innovative digital solutions. With over 15 years of combined experience, 
              we've helped numerous businesses transform their digital presence and 
              achieve their goals.
            </p>
            <p>
              Our approach combines cutting-edge technology with creative thinking 
              to deliver solutions that not only meet but exceed expectations. We 
              believe in building long-term partnerships with our clients, supporting 
              their growth every step of the way.
            </p>
            <div className="about-features">
              <div className="feature">
                <span className="feature-icon">✓</span>
                <span>Innovative Solutions</span>
              </div>
              <div className="feature">
                <span className="feature-icon">✓</span>
                <span>Expert Team</span>
              </div>
              <div className="feature">
                <span className="feature-icon">✓</span>
                <span>24/7 Support</span>
              </div>
              <div className="feature">
                <span className="feature-icon">✓</span>
                <span>Proven Track Record</span>
              </div>
            </div>
          </div>

          <div className="about-stats">
            {stats.map((stat, idx) => (
              <div key={idx} className="stat-card">
                <h3>{stat.number}</h3>
                <p>{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;

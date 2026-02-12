import React from 'react';
import '../styles/Services.css';

const Services = () => {
  const services = [
    {
      id: 1,
      icon: '🎨',
      title: 'Web Design',
      description: 'Creating beautiful and responsive web designs that engage your audience and drive conversions.'
    },
    {
      id: 2,
      icon: '⚙️',
      title: 'Web Development',
      description: 'Building robust and scalable web applications using modern technologies and best practices.'
    },
    {
      id: 3,
      icon: '📱',
      title: 'Mobile Apps',
      description: 'Developing intuitive mobile applications for iOS and Android platforms.'
    },
    {
      id: 4,
      icon: '📊',
      title: 'Data Analytics',
      description: 'Transforming raw data into actionable insights to drive business decisions.'
    },
    {
      id: 5,
      icon: '🔒',
      title: 'Security',
      description: 'Ensuring your digital assets are protected with industry-leading security solutions.'
    },
    {
      id: 6,
      icon: '☁️',
      title: 'Cloud Solutions',
      description: 'Migrating and managing your infrastructure on scalable cloud platforms.'
    }
  ];

  return (
    <section className="services" id="services">
      <div className="services-container">
        <div className="section-header">
          <h2>Our Services</h2>
          <p>Comprehensive solutions tailored to your business needs</p>
        </div>

        <div className="services-grid">
          {services.map(service => (
            <div key={service.id} className="service-card">
              <div className="service-icon">{service.icon}</div>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;

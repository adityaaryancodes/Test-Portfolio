import React, { useState } from 'react';
import '../styles/Portfolio.css';

const Portfolio = () => {
  const [filter, setFilter] = useState('all');

  const projects = [
    {
      id: 1,
      title: 'E-Commerce Platform',
      category: 'web',
      image: '🛍️',
      description: 'Full-stack e-commerce solution with payment integration',
      tech: ['React', 'Node.js', 'MongoDB']
    },
    {
      id: 2,
      title: 'Fitness Tracker App',
      category: 'mobile',
      image: '💪',
      description: 'Mobile app for tracking fitness activities and workouts',
      tech: ['React Native', 'Firebase']
    },
    {
      id: 3,
      title: 'Dashboard Analytics',
      category: 'web',
      image: '📈',
      description: 'Real-time analytics dashboard for business insights',
      tech: ['React', 'D3.js', 'Express']
    },
    {
      id: 4,
      title: 'Social Media App',
      category: 'mobile',
      image: '📲',
      description: 'Cross-platform social networking application',
      tech: ['React Native', 'Firebase', 'Redux']
    },
    {
      id: 5,
      title: 'AI Chatbot',
      category: 'web',
      image: '🤖',
      description: 'Intelligent chatbot powered by machine learning',
      tech: ['Python', 'TensorFlow', 'React']
    },
    {
      id: 6,
      title: 'Content Management',
      category: 'web',
      image: '📝',
      description: 'Headless CMS with powerful content management features',
      tech: ['Next.js', 'GraphQL', 'PostgreSQL']
    }
  ];

  const filteredProjects = filter === 'all' 
    ? projects 
    : projects.filter(p => p.category === filter);

  return (
    <section className="portfolio" id="portfolio">
      <div className="portfolio-container">
        <div className="section-header">
          <h2>Our Portfolio</h2>
          <p>Showcase of our recent projects and achievements</p>
        </div>

        <div className="filter-buttons">
          <button 
            className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
            onClick={() => setFilter('all')}
          >
            All Projects
          </button>
          <button 
            className={`filter-btn ${filter === 'web' ? 'active' : ''}`}
            onClick={() => setFilter('web')}
          >
            Web
          </button>
          <button 
            className={`filter-btn ${filter === 'mobile' ? 'active' : ''}`}
            onClick={() => setFilter('mobile')}
          >
            Mobile
          </button>
        </div>

        <div className="portfolio-grid">
          {filteredProjects.map(project => (
            <div key={project.id} className="portfolio-card">
              <div className="portfolio-image">{project.image}</div>
              <div className="portfolio-content">
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className="portfolio-tech">
                  {project.tech.map((tech, idx) => (
                    <span key={idx} className="tech-tag">{tech}</span>
                  ))}
                </div>
                <button className="portfolio-link">View Project →</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;

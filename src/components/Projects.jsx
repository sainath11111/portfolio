import React from 'react';
import { ExternalLink, Link as LinkIcon } from 'lucide-react';
import './Projects.css';

const Projects = () => {
  const projects = [
    {
      title: 'StayScape – Travel & Hotel Booking Platform',
      description: 'Developed a full-stack travel platform using MongoDB, Express.js, React.js, and Node.js. Implemented hotel listings, destination exploration, user authentication, and booking workflows. Designed responsive user interfaces to ensure seamless experience across devices. Built RESTful APIs and integrated MongoDB for efficient data management.',
      tech: ['MongoDB', 'Express.js', 'React.js', 'Node.js'],
    },
    {
      title: 'Smart Insurance Hub',
      description: 'Architected a secure insurance platform using Entity Framework Core, JWT-based authentication, and BCrypt password hashing. Built scalable REST endpoints for real-time customer interactions and integrated AWS S3 to manage a secure document upload and verification workflow.',
      tech: ['C#', 'ASP.NET Core', 'PostgreSQL', 'Supabase', 'AWS S3', 'JWT'],
    },
    {
      title: 'Movie Recommendation System',
      description: 'Developed a personalized recommendation engine using content-based filtering with genre and keyword similarity. Built REST endpoints, Django views/templates, and implemented TF-IDF and cosine similarity for real-time suggestions.',
      tech: ['Python', 'Django', 'Machine Learning', 'TF-IDF'],
    },
    {
      title: 'HealthHub-Finder',
      description: 'Created a healthcare finder application enabling users to search hospitals and clinics via filters and location-based suggestions. Implemented secure authentication, MVC architecture, optimized PostgreSQL queries, and scalable backend modules.',
      tech: ['PHP', 'CodeIgniter', 'PostgreSQL', 'MVC'],
    },
    {
      title: 'Airline Management System',
      description: 'Developed a complete airline booking and management system with modules for scheduling flights, passenger registration, ticket booking/cancellation, and admin dashboards. Implemented CRUD operations with JDBC.',
      tech: ['Java', 'MySQL', 'JDBC'],
    }
  ];

  return (
    <section id="projects" className="section">
      <div className="container">
        <h2 className="section-title">Featured <span className="text-gradient">Projects</span></h2>
        
        <div className="projects-grid">
          {projects.map((project, index) => (
            <div key={index} className="project-card glass-panel">
              <div className="project-content">
                <h3 className="project-title">{project.title}</h3>
                <p className="project-description">{project.description}</p>
                <div className="project-tech">
                  {project.tech.map((tech, i) => (
                    <span key={i} className="tech-badge">{tech}</span>
                  ))}
                </div>
              </div>
              {/* Optional Links section, uncomment and add links if available
              <div className="project-links">
                <a href="#" className="project-link" aria-label="Github Repo">
                  <Github size={20} />
                </a>
                <a href="#" className="project-link" aria-label="Live Site">
                  <ExternalLink size={20} />
                </a>
              </div>
              */}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;

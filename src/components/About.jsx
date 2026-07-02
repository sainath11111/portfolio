import React from 'react';
import './About.css';
import { User, Code, Database, Globe } from 'lucide-react';

const About = () => {
  return (
    <section id="about" className="section">
      <div className="container">
        <h2 className="section-title">About <span className="text-gradient">Me</span></h2>
        
        <div className="about-content">
          <div className="about-text glass-panel animate-fade-in">
            <h3>My Objective</h3>
            <p>
              I am an entry-level Software Engineer with a strong foundation in Java, Python, and SQL, focusing on backend and full-stack development. I am highly experienced in designing MVC-based applications and relational database solutions through both academic and real-world projects.
            </p>
            <p>
              I am proficient in Git-based collaboration and have quickly adapted to enterprise development workflows. My primary goal is to contribute to scalable, high-performance software systems in a professional IT environment, continuously learning and delivering value.
            </p>
          </div>
          
          <div className="about-cards">
            <div className="glass-panel feature-card">
              <Code className="feature-icon" />
              <h4>Full Stack</h4>
              <p>Building end-to-end web applications with modern tech stacks.</p>
            </div>
            
            <div className="glass-panel feature-card">
              <Database className="feature-icon" />
              <h4>Database Design</h4>
              <p>Designing optimized relational databases with PostgreSQL & MySQL.</p>
            </div>
            
            <div className="glass-panel feature-card">
              <Globe className="feature-icon" />
              <h4>Scalable Systems</h4>
              <p>Developing scalable backend APIs and high-performance services.</p>
            </div>
            
            <div className="glass-panel feature-card">
              <User className="feature-icon" />
              <h4>Agile & Git</h4>
              <p>Collaborating effectively using Git workflows and Agile methodologies.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;

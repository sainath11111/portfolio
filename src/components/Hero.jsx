import React from 'react';
import { Link } from 'react-scroll';
import { ArrowRight, Download } from 'lucide-react';
import profileImg from '../assets/profile.jpeg';
import './Hero.css';

const Hero = () => {
  return (
    <section id="home" className="hero section">
      <div className="bg-glow" style={{ top: '20%', left: '10%' }}></div>
      <div className="bg-glow" style={{ bottom: '10%', right: '10%', animationDelay: '-4s' }}></div>
      
      <div className="container hero-container animate-fade-in">
        <div className="hero-content">
          <h2 className="greeting">Hello, I'm</h2>
          <h1 className="name">Sainath <span className="text-gradient">Zinjurde</span></h1>
          <h3 className="role">Full Stack Software Developer</h3>
          <p className="description">
            Entry-level Software Engineer with a strong foundation in Java, Python, and SQL, focused on backend and full-stack development. Seeking to contribute to scalable, high-performance software systems.
          </p>
          
          <div className="cta-group">
            <Link to="projects" smooth={true} offset={-70} duration={500} className="btn btn-primary">
              View My Work <ArrowRight size={18} style={{ marginLeft: '8px' }} />
            </Link>
            <a href="c:\Users\hp\OneDrive\Desktop\msc-cs\portfolio\sainath_zinjurde_dev.pdf" target="_blank" rel="noopener noreferrer" className="btn btn-outline" download>
              Download Resume <Download size={18} style={{ marginLeft: '8px' }} />
            </a>
          </div>
        </div>
        
        <div className="hero-visual">
          <div className="avatar-container glass-panel">
            <img src={profileImg} alt="Sainath Zinjurde" className="profile-image" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;

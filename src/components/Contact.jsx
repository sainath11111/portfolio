import React from 'react';
import { Mail, Phone, Link as LinkIcon, MapPin } from 'lucide-react';
import './Contact.css';

const Contact = () => {
  return (
    <section id="contact" className="section contact-section">
      <div className="container">
        <div className="contact-container glass-panel">
          <div className="contact-info">
            <h2 className="section-title" style={{ textAlign: 'left', marginBottom: '1rem' }}>
              Let's <span className="text-gradient">Connect</span>
            </h2>
            <p className="contact-desc">
              I'm currently seeking new opportunities as a Software Engineer. Whether you have a question or just want to say hi, I'll try my best to get back to you!
            </p>
            
            <div className="contact-links">
              <a href="mailto:zinjurdesainath@gmail.com" className="contact-link">
                <Mail className="contact-icon" />
                <span>zinjurdesainath@gmail.com</span>
              </a>
              <a href="tel:+919175169271" className="contact-link">
                <Phone className="contact-icon" />
                <span>+91 9175169271</span>
              </a>
              <a href="https://github.com/sainath11111" target="_blank" rel="noopener noreferrer" className="contact-link">
                <LinkIcon className="contact-icon" />
                <span>github.com/sainath11111</span>
              </a>
              <a href="https://www.linkedin.com/in/sainath-zinjurde/" target="_blank" rel="noopener noreferrer" className="contact-link">
                <LinkIcon className="contact-icon" />
                <span>linkedin.com/in/sainath-zinjurde</span>
              </a>
              <div className="contact-link">
                <MapPin className="contact-icon" />
                <span>Maharashtra, India</span>
              </div>
            </div>
          </div>
          
          <div className="contact-form-container">
            {/* A simple mailto form placeholder or a real form using an API */}
            <form className="contact-form" action="mailto:zinjurdesainath@gmail.com" method="post" encType="text/plain">
              <div className="form-group">
                <label htmlFor="name">Name</label>
                <input type="text" id="name" name="name" placeholder="Your Name" required />
              </div>
              <div className="form-group">
                <label htmlFor="email">Email</label>
                <input type="email" id="email" name="email" placeholder="Your Email" required />
              </div>
              <div className="form-group">
                <label htmlFor="message">Message</label>
                <textarea id="message" name="message" rows="4" placeholder="Your Message" required></textarea>
              </div>
              <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>Send Message</button>
            </form>
          </div>
        </div>
      </div>
      
      <footer className="footer">
        <p>&copy; {new Date().getFullYear()} Sainath Zinjurde. Built with React & Vite.</p>
      </footer>
    </section>
  );
};

export default Contact;

import React from 'react';
import { GraduationCap, Award } from 'lucide-react';
import './Education.css';

const Education = () => {
  return (
    <section id="education" className="section">
      <div className="container">
        <h2 className="section-title">Education & <span className="text-gradient">Certifications</span></h2>
        
        <div className="edu-cert-container">
          {/* Education Timeline */}
          <div className="edu-column">
            <h3 className="column-title">
              <GraduationCap className="icon" /> Education
            </h3>
            <div className="timeline">
              <div className="timeline-item glass-panel">
                <div className="timeline-dot"></div>
                <h4 className="timeline-degree">B.Sc. Computer Science</h4>
                <h5 className="timeline-inst">Savitribai Phule Pune University</h5>
                <p className="timeline-date">July 2022 – May 2025</p>
                <p className="timeline-details">CGPA: 9.5/10</p>
              </div>
            </div>
          </div>
          
          {/* Certifications Timeline */}
          <div className="cert-column">
            <h3 className="column-title">
              <Award className="icon" /> Certifications
            </h3>
            <div className="timeline">
              <div className="timeline-item glass-panel">
                <div className="timeline-dot"></div>
                <h4 className="timeline-degree">Java Certification</h4>
                <h5 className="timeline-inst">Techorbit Infosystems</h5>
                <p className="timeline-date">July 2024</p>
              </div>
              <div className="timeline-item glass-panel">
                <div className="timeline-dot"></div>
                <h4 className="timeline-degree">Data Structure Using C</h4>
                <h5 className="timeline-inst">Techorbit Infosystems</h5>
                <p className="timeline-date">March 2024</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;

import React from 'react';
import './Skills.css';

const Skills = () => {
  const skillCategories = [
    {
      title: 'Frontend Development',
      skills: ['React.js', 'JavaScript', 'HTML5', 'CSS3', 'Tailwind CSS', 'Responsive UI Development', 'Bootstrap', 'Flutter']
    },
    {
      title: 'Backend Development',
      skills: ['Node.js', 'Express.js', 'REST APIs', 'Java', 'Python', 'C', 'C#', 'Django', 'PHP (CodeIgniter)', 'ASP.NET']
    },
    {
      title: 'Databases',
      skills: ['MongoDB', 'PostgreSQL', 'MySQL']
    },
    {
      title: 'Tools & Platforms',
      skills: ['Git', 'GitHub', 'VS Code', 'Eclipse', 'Render', 'Antigravity']
    },
    {
      title: 'Core Concepts',
      skills: ['Agile Methodologies', 'SDLC', 'MVC Architecture', 'Data Structures', 'Algorithms', 'OOP']
    }
  ];

  return (
    <section id="skills" className="section">
      <div className="container">
        <h2 className="section-title">My <span className="text-gradient">Skills</span></h2>
        
        <div className="skills-container">
          {skillCategories.map((category, index) => (
            <div key={index} className="skill-category glass-panel">
              <h3 className="category-title">{category.title}</h3>
              <div className="skills-list">
                {category.skills.map((skill, i) => (
                  <span key={i} className="skill-tag">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;

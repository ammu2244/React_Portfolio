import { useEffect, useRef } from 'react';
import './Skills.css';

const skills = [
  {
    name: 'Python',
    icon: '🐍',
    level: 85,
    color: '#3776ab',
    description: 'AI/ML, automation, data analysis',
  },
  {
    name: 'C',
    icon: '⚙️',
    level: 75,
    color: '#555555',
    description: 'Systems programming, algorithms',
  },
  {
    name: 'C++',
    icon: '🔧',
    level: 75,
    color: '#00599c',
    description: 'Object-oriented, competitive coding',
  },
  {
    name: 'Java',
    icon: '☕',
    level: 70,
    color: '#f89820',
    description: 'Application development, OOP',
  },
  {
    name: 'Data Structures',
    icon: '🏗️',
    level: 80,
    color: '#6c63ff',
    description: 'Trees, graphs, dynamic programming',
  },
];

export default function Skills() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) entry.target.classList.add('visible');
      },
      { threshold: 0.12 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="skills section" id="skills" ref={sectionRef}>
      <div className="glow-orb skills-orb" />

      <div className="container">
        <div className="section-header">
          <span className="section-label">My Skills</span>
          <h2 className="section-title">
            Technologies I <span>Work With</span>
          </h2>
        </div>

        <div className="skills-grid">
          {skills.map((skill, i) => (
            <div
              className="skill-card"
              key={skill.name}
              style={{ '--delay': `${i * 0.1}s`, '--skill-color': skill.color }}
            >
              <div className="skill-icon">{skill.icon}</div>
              <div className="skill-info">
                <h3 className="skill-name">{skill.name}</h3>
                <p className="skill-desc">{skill.description}</p>
              </div>
              <div className="skill-bar-wrapper">
                <div className="skill-bar">
                  <div
                    className="skill-bar-fill"
                    style={{ '--fill': `${skill.level}%` }}
                  />
                </div>
                <span className="skill-percent">{skill.level}%</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

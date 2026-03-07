import { useEffect, useRef } from 'react';
import './Hero.css';

export default function Hero() {
  const heroRef = useRef(null);

  useEffect(() => {
    const el = heroRef.current;
    if (el) el.classList.add('loaded');
  }, []);

  return (
    <section className="hero section" id="home" ref={heroRef}>
      {/* Background orbs */}
      <div className="glow-orb hero-orb-1" />
      <div className="glow-orb hero-orb-2" />

      {/* Floating particles */}
      <div className="hero-particles">
        {[...Array(6)].map((_, i) => (
          <div key={i} className={`particle particle-${i + 1}`} />
        ))}
      </div>

      <div className="container hero-container">
        <div className="hero-content">
          <div className="hero-greeting">
            <span className="greeting-line" />
            <span className="greeting-text">Hello, I'm</span>
          </div>

          <h1 className="hero-name">
            Rakshitha <span className="gradient-text">D</span>
          </h1>

          <p className="hero-title">
            <span className="title-icon">✦</span>
            AI Enthusiast
            <span className="title-dot">·</span>
            Software Developer
            <span className="title-dot">·</span>
            CS Student
          </p>

          <p className="hero-description">
            Passionate about building intelligent applications and learning modern technologies.
          </p>

          <div className="hero-buttons">
            <a href="#projects" className="btn btn-primary">
              <span>View Projects</span>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M7 17l9.2-9.2M17 17V7H7" />
              </svg>
            </a>
            <a href="#contact" className="btn btn-outline">
              <span>Contact Me</span>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </a>
            <a href="/resume.pdf" download className="btn btn-outline btn-resume">
              <span>Download Resume</span>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M7 10l5 5 5-5M12 15V3" />
              </svg>
            </a>
          </div>

          <div className="hero-stats">
            <div className="stat">
              <span className="stat-number">5+</span>
              <span className="stat-label">Projects</span>
            </div>
            <div className="stat-divider" />
            <div className="stat">
              <span className="stat-number">5+</span>
              <span className="stat-label">Skills</span>
            </div>
            <div className="stat-divider" />
            <div className="stat">
              <span className="stat-number">CS</span>
              <span className="stat-label">Student</span>
            </div>
          </div>
        </div>
      </div>

      <div className="scroll-indicator">
        <div className="scroll-mouse">
          <div className="scroll-dot" />
        </div>
        <span className="scroll-text">Scroll Down</span>
      </div>
    </section>
  );
}

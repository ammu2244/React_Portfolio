import { useEffect, useRef } from 'react';
import './About.css';

export default function About() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      },
      { threshold: 0.15 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="about section" id="about" ref={sectionRef}>
      <div className="container">
        <div className="section-header">
          <span className="section-label">About Me</span>
          <h2 className="section-title">
            Get to Know <span>Me</span>
          </h2>
        </div>

        <div className="about-grid">
          {/* Decorative code block */}
          <div className="about-visual">
            <div className="code-window">
              <div className="code-dots">
                <span className="dot dot-red" />
                <span className="dot dot-yellow" />
                <span className="dot dot-green" />
              </div>
              <pre className="code-content">
                <code>
{`const rakshitha = {
  role: "CS Student",
  passion: [
    "Problem Solving",
    "Building Applications",
    "Learning New Tech"
  ],
  languages: ["Python", "C",
    "C++", "Java"],
  motto: "Code. Learn. Grow."
};`}
                </code>
              </pre>
            </div>
          </div>

          <div className="about-text">
            <p className="about-para">
              I'm a <strong>Computer Science student</strong> with a deep interest in
              Artificial Intelligence and Software Development. I love exploring how
              intelligent systems can solve real-world problems and improve everyday
              experiences.
            </p>
            <p className="about-para">
              I'm passionate about <strong>problem solving</strong> and enjoy building
              useful applications that make a difference. Whether it's analyzing data,
              creating APIs, or designing intuitive interfaces, I thrive on turning
              ideas into working software.
            </p>
            <p className="about-para">
              I'm always eager to <strong>learn new technologies</strong> and sharpen my
              programming skills. From mastering data structures to experimenting with
              AI frameworks, I'm constantly growing as a developer and embracing every
              challenge along the way.
            </p>

            <div className="about-highlights">
              <div className="highlight-item">
                <span className="highlight-icon">🎓</span>
                <div>
                  <strong>B.E. Computer Science</strong>
                  <span className="highlight-sub">4MH23CS126</span>
                </div>
              </div>
              <div className="highlight-item">
                <span className="highlight-icon">🧩</span>
                <div>
                  <strong>Problem Solver</strong>
                  <span className="highlight-sub">Loves tackling challenges</span>
                </div>
              </div>
              <div className="highlight-item">
                <span className="highlight-icon">📚</span>
                <div>
                  <strong>Continuous Learner</strong>
                  <span className="highlight-sub">Always exploring new tech</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

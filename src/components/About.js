import React, { useState, useEffect } from "react";
import Naniprofile from "../assets/Naniprofile.png";

function About() {
  const [activeSkill, setActiveSkill] = useState(null);
  const [isVisible, setIsVisible] = useState(false);
  const [skillsAnimated, setSkillsAnimated] = useState(false);

  const RESUME_FILE_ID = "14RBtSszQjm0D6DqE0xRzBxvJdDOGv1tO";

  const skillsData = [
  { name: "React & Angular", level: 90, icon: "⚛️", experience: "3+ years" },
  { name: "JavaScript (ES6+)", level: 85, icon: "🚀", experience: "3+ years" },
  { name: "HTML & CSS", level: 95, icon: "🎨", experience: "4+ years" },
  { name: "ExpressJS & MongoDB", level: 75, icon: "🔧", experience: "2+ years" },
  { name: "Azure DevOps", level: 70, icon: "☁️", experience: "1+ years" },
  { name: "C#", level: 80, icon: "⚙️", experience: "2+ years" },  // Added C#
];


  const achievements = [
    { number: "20+", label: "Projects Completed" },
    { number: "3+", label: "Years Experience" },
    { number: "100%", label: "Client Satisfaction" },
    { number: "24/7", label: "Learning Mode" },
  ];

  const handleResumeDownload = () => {
    const downloadUrl = `https://drive.google.com/uc?export=download&id=${RESUME_FILE_ID}`;
    const link = document.createElement("a");
    link.href = downloadUrl;
    link.setAttribute("download", "Nani_Resume.pdf");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  useEffect(() => {
    const aboutSection = document.querySelector(".about");
    if (!aboutSection) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
            setTimeout(() => setSkillsAnimated(true), 500);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.3 }
    );
    observer.observe(aboutSection);
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <style>{`
        .about {
          padding: 100px 20px;
          background: linear-gradient(135deg, #0a0f1c 0%, #1a1a2e 50%, #16213e 100%);
          color: white;
          position: relative;
          overflow: hidden;
          min-height: 100vh;
          display: flex;
          align-items: center;
          font-family: 'Poppins', 'Segoe UI', 'Roboto', sans-serif;
        }
        .profile-image-wrapper {
          text-align: center;
          margin-bottom: 30px;
        }
        .profile-image {
          width: 160px;
          height: 160px;
          border-radius: 50%;
          object-fit: cover;
          border: 4px solid #00ffcc;
          box-shadow: 0 4px 20px rgba(0, 255, 204, 0.16);
          background: #16213e;
        }
        .about-bg-elements {
          position: absolute;
          top: 0; left: 0;
          width: 100%; height: 100%;
          pointer-events: none;
          z-index: 0;
        }
        .bg-circle {
          position: absolute;
          border-radius: 50%;
          background: radial-gradient(circle, rgba(0,255,163,0.1) 0%, transparent 70%);
          animation: float 6s ease-in-out infinite;
        }
        .circle-1 { width: 300px; height: 300px; top: 10%; left: 10%; animation-delay: 0s; }
        .circle-2 { width: 200px; height: 200px; top: 60%; right: 15%; animation-delay: 2s; }
        .circle-3 { width: 150px; height: 150px; bottom: 20%; left: 60%; animation-delay: 4s; }
        
        .about-container {
          max-width: 1000px;
          margin: auto;
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 60px;
          align-items: start;
          position: relative;
          z-index: 1;
        }
        .about-text {
          opacity: 0;
          transform: translateX(-50px);
          transition: all 0.8s cubic-bezier(0.4,0,0.2,1);
        }
        .about-text.visible {
          opacity: 1;
          transform: translateX(0);
        }
        .about-text h2 {
          font-size: 3rem;
          margin-bottom: 30px;
          color: #00ffcc;
          font-weight: 700;
          line-height: 1.2;
        }
        .title-accent {
          color: #ff8c1a;
          font-size: 4rem;
        }
        .greeting {
          font-size: 1.5rem;
          margin-bottom: 20px;
          font-weight: 500;
        }
        .wave {
          display: inline-block;
          animation: wave 2s ease-in-out infinite;
          margin-left: 10px;
        }
        @keyframes wave {
          0%, 100% {transform: rotate(0deg);}
          25% {transform: rotate(20deg);}
          75% {transform: rotate(-20deg);}
        }
        .highlight {
          color: #00ffcc;
          font-weight: bold;
          text-shadow: 0 0 10px rgba(0,255,204,0.3);
        }
        .role {
          color: #ff8c1a;
          font-weight: 600;
        }
        .tech-highlight {
          color: #00ffcc;
          font-weight: 500;
          padding: 2px 6px;
          background: rgba(0,255,204,0.1);
          border-radius: 4px;
          margin: 0 2px;
        }
        .description, .about-text p {
          font-size: 1.1rem;
          margin-bottom: 20px;
          line-height: 1.7;
          color: #e0e0e0;
        }
        .motivation {
          font-size: 1.2rem;
          color: #00ffcc;
          font-weight: 500;
          margin-top: 30px;
        }
        .achievements {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 20px;
          margin-top: 40px;
          align-items: center;
          justify-items: center;
        }
        .achievement-item {
          text-align: center;
          padding: 20px;
          background: rgba(255,255,255,0.05);
          border-radius: 15px;
          border: 1px solid rgba(0,255,204,0.2);
          backdrop-filter: blur(10px);
          opacity: 0;
          transform: translateY(30px);
          transition: all 0.6s ease;
          min-height: 120px;
          width: 100%;
          display: flex;
          flex-direction: column;
          justify-content: center;
          box-sizing: border-box;
        }
        .achievement-item.visible {
          opacity: 1;
          transform: translateY(0);
        }
        .achievement-item:nth-child(1) { transition-delay: 0.1s; }
        .achievement-item:nth-child(2) { transition-delay: 0.2s; }
        .achievement-item:nth-child(3) { transition-delay: 0.3s; }
        .achievement-item:nth-child(4) { transition-delay: 0.4s; }
        .achievement-number {
          font-size: 2rem;
          font-weight: 700;
          color: #ff8c1a;
          margin-bottom: 5px;
        }
        .achievement-label {
          font-size: 0.9rem;
          color: #ccc;
        }
       .about-skills {
         background: rgba(255,255,255,0.05);
         padding: 40px;
         border-radius: 20px;
         box-shadow: 0 10px 30px rgba(0,0,0,0.3);
         border: 1px solid rgba(0,255,204,0.2);
         backdrop-filter: blur(15px);
         opacity: 0;
         transform: translateX(50px);
         transition: all 0.8s cubic-bezier(0.4,0,0.2,1);
         margin-top: 290px;   
        }

        .about-skills.visible {
          opacity: 1;
          transform: translateX(0);
        }
        .about-skills h3 {
          margin-bottom: 40px;
          color: #00ffcc;
          font-size: 1.8rem;
          display: flex;
          align-items: center;
          gap: 10px;
        }
        .skills-icon { font-size: 1.5rem; }
        .skills-list { margin-bottom: 30px; }
        .skill-item {
          margin-bottom: 40px;
          position: relative;
          opacity: 0;
          transform: translateY(20px);
          transition: all 0.6s ease;
        }
        .skill-item.animated {
          opacity: 1;
          transform: translateY(0);
        }
        .skill-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 8px;
        }
        .skill-icon {
          font-size: 1.2rem;
          margin-right: 10px;
        }
        .skill-name {
          flex: 1;
          font-weight: 500;
          color: #fff;
        }
        .skill-percentage {
          color: #00ffcc;
          font-weight: 600;
          font-size: 0.9rem;
        }
        .skill-bar {
          height: 8px;
          background: rgba(255,255,255,0.1);
          border-radius: 10px;
          overflow: hidden;
          position: relative;
        }
        .skill-progress {
          height: 100%;
          background: linear-gradient(45deg, #00ffcc, #ff8c1a);
          border-radius: 10px;
          transition: width 1.5s cubic-bezier(0.4,0,0.2,1);
          position: relative;
        }
        .skill-progress::after {
          content: "";
          position: absolute;
          top: 0; left: 0; right: 0; bottom: 0;
          background: linear-gradient(90deg, transparent, rgba(255,255,255,0.3), transparent);
          animation: shimmer 2s infinite;
        }
        @keyframes shimmer {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
        .skill-tooltip {
          position: absolute;
          top: -35px;
          right: 0;
          background: rgba(0,0,0,0.8);
          color: #fff;
          padding: 5px 10px;
          border-radius: 5px;
          font-size: 0.8rem;
          white-space: nowrap;
          z-index: 10;
        }
        .resume-section {
          text-align: center;
          margin-top: 30px;
        }
        .resume-btn {
          background: linear-gradient(45deg, #00ffcc, #ff8c1a);
          border: none;
          padding: 15px 30px;
          border-radius: 25px;
          color: white;
          font-weight: 600;
          font-size: 1rem;
          cursor: pointer;
          transition: all 0.3s ease;
          display: flex;
          align-items: center;
          gap: 10px;
          margin: 0 auto;
          box-shadow: 0 5px 20px rgba(0,255,204,0.3);
        }
        .resume-btn:hover {
          transform: translateY(-3px);
          box-shadow: 0 8px 25px rgba(0,255,204,0.4);
          background: linear-gradient(45deg, #ff8c1a, #00ffcc);
        }
        .resume-btn:active { transform: translateY(-1px); }
        .resume-icon { font-size: 1.2rem; }
        @keyframes float {
          0%,100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(5deg); }
        }
        @media (max-width: 768px) {
          .about-container { grid-template-columns: 1fr; gap: 40px; }
          .about-text h2 { font-size: 2.5rem; }
          .achievements { grid-template-columns: repeat(2, 1fr); gap: 15px; }
          .about-skills { padding: 30px 20px; }
          .profile-image { width: 120px; height: 120px; }
        }
        @media (max-width: 480px) {
          .about { padding: 60px 15px; }
          .about-text h2 { font-size: 2rem; }
          .achievements { grid-template-columns: 1fr; }
          .achievement-number { font-size: 1.5rem; }
          .profile-image { width: 90px; height: 90px; }
        }
      `}</style>

      <section className="about" id="about">
        <div className="about-container">
          <div className={`about-text ${isVisible ? "visible" : ""}`}>
            <h2>
              About Me
              <span className="title-accent">.</span>
            </h2>

            <div className="profile-image-wrapper">
              <img src={Naniprofile} alt="Nani Professional" className="profile-image" />
            </div>

            <div className="intro-text">
              <p className="greeting">
                Hi, I'm <span className="highlight">Nani</span>
                <span className="wave">👋</span>
              </p>
              <p className="description">
                A passionate <span className="role">Frontend Developer</span> with 3+ years of experience building responsive and modern web applications using
                <strong> React, Angular, JavaScript, HTML, and CSS</strong>.
              </p>
              <p>
                I also have hands-on experience with backend technologies like
                <span className="tech-highlight">ExpressJS</span>,
                <span className="tech-highlight">MongoDB</span>, and
                <span className="tech-highlight">Azure DevOps CI/CD</span>. I love solving complex problems and creating intuitive user experiences.
              </p>
              <p className="motivation">🚀 Always eager to learn and explore new technologies!</p>
            </div>

            <div className="achievements">
              {achievements.map((achievement, index) => (
                <div key={index} className={`achievement-item ${isVisible ? "visible" : ""}`}>
                  <div className="achievement-number">{achievement.number}</div>
                  <div className="achievement-label">{achievement.label}</div>
                </div>
              ))}
            </div>
          </div>

          <div className={`about-skills ${isVisible ? "visible" : ""}`}>
            <h3>
              <span className="skills-icon">💡</span>
              Technical Skills
            </h3>
            <div className="skills-list">
              {skillsData.map((skill, index) => (
                <div
                  key={index}
                  className={`skill-item ${skillsAnimated ? "animated" : ""}`}
                  onMouseEnter={() => setActiveSkill(index)}
                  onMouseLeave={() => setActiveSkill(null)}
                >
                  <div className="skill-header">
                    <span className="skill-icon">{skill.icon}</span>
                    <span className="skill-name">{skill.name}</span>
                    <span className="skill-percentage">{skill.level}%</span>
                  </div>
                  <div className="skill-bar">
                    <div
                      className="skill-progress"
                      style={{
                        width: skillsAnimated ? `${skill.level}%` : "0%",
                        animationDelay: `${index * 0.2}s`,
                      }}
                    ></div>
                  </div>
                  {activeSkill === index && (
                    <div className="skill-tooltip">Experience: {skill.experience}</div>
                  )}
                </div>
              ))}
            </div>
            <div className="resume-section">
              <button className="resume-btn" onClick={handleResumeDownload} aria-label="Download Resume">
                <span className="resume-icon">📄</span>
                Download Resume
              </button>
            </div>
          </div>
        </div>

        <div className="about-bg-elements">
          <div className="bg-circle circle-1"></div>
          <div className="bg-circle circle-2"></div>
          <div className="bg-circle circle-3"></div>
        </div>
      </section>
    </>
  );
}

export default About;

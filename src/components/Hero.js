import React, { useState, useEffect } from "react";
import bgImage from "../assets/Bg.jpg";
function Hero() {
  const [currentRole, setCurrentRole] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 50, y: 50 });

  const roles = [
    "Frontend Developer",
    "React Specialist",
    "Angular Developer",
    "UI/UX Enthusiast",
    "Problem Solver",
  ];

  // Typing animation effect
  useEffect(() => {
    const currentWord = roles[currentRole];
    const timeoutDuration = isDeleting ? 50 : 150;

    const t = setTimeout(() => {
      if (!isDeleting) {
        if (displayText.length < currentWord.length) {
          setDisplayText(currentWord.slice(0, displayText.length + 1));
        } else {
          setTimeout(() => setIsDeleting(true), 2000);
        }
      } else {
        if (displayText.length > 0) {
          setDisplayText(currentWord.slice(0, displayText.length - 1));
        } else {
          setIsDeleting(false);
          setCurrentRole((prev) => (prev + 1) % roles.length);
        }
      }
    }, timeoutDuration);

    return () => clearTimeout(t);
  }, [displayText, isDeleting, currentRole, roles]);

  // Mouse parallax effect for background position
  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth) * 100,
        y: (e.clientY / window.innerHeight) * 100,
      });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  const scrollToSection = (sectionId) => {
    document.getElementById(sectionId)?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  return (
    <>
      <style>{`
        /* ===== CSS CUSTOM PROPERTIES (SMALLER SIZES) ===== */
        :root {
          /* Colors */
          --primary-teal: #00ffcc;
          --primary-orange: #ff8c1a;
          --text-primary: #ffffff;
          --text-secondary: #e0e0e0;
          --text-muted: #cccccc;
          --bg-overlay: rgba(0, 0, 0, 0.6);
          
          /* Smaller Spacing Scale */
          --spacing-xs: 6px;
          --spacing-sm: 10px;
          --spacing-md: 15px;
          --spacing-lg: 20px;
          --spacing-xl: 25px;
          --spacing-2xl: 30px;
          --spacing-3xl: 35px;
          
          /* Smaller Typography Scale */
          --text-xs: 0.8rem;
          --text-sm: 0.9rem;
          --text-base: 1rem;
          --text-lg: 1.1rem;
          --text-xl: 1.4rem;
          --text-2xl: 1.8rem;
          --text-3xl: 2.5rem;
          --text-4xl: 3rem;
          
          /* Transitions */
          --transition-fast: 0.2s cubic-bezier(0.4, 0, 0.2, 1);
          --transition-normal: 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          
          /* Shadows */
          --shadow-glow-teal: 0 0 15px rgba(0, 255, 204, 0.4);
          --shadow-button-primary: 0 4px 20px rgba(0, 255, 204, 0.3);
          --shadow-button-hover: 0 6px 25px rgba(0, 255, 204, 0.5);
        }

        /* ===== GLOBAL STYLES ===== */
        body, html {
          margin: 0;
          padding: 0;
          overflow-x: hidden;
          height: 100%;
          font-family: 'Inter', 'Segoe UI', 'Roboto', sans-serif;
        }

        /* ===== HERO SECTION (SMALLER HEIGHT) ===== */
        .hero {
          height: 129vh; /* Reduced from 100vh */
          width: 100%;
          background-size: cover;
          background-position: center;
          background-repeat: no-repeat;
          background-attachment: fixed;
          display: flex;
          justify-content: center;
          align-items: center;
          color: var(--text-primary);
          text-align: center;
          padding: var(--spacing-md);
          position: relative;
          z-index: 1;
          overflow: hidden;
        }

        /* ===== ENHANCED OVERLAY ===== */
        .hero-overlay {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: 
            radial-gradient(ellipse at top left, rgba(0, 255, 163, 0.1) 0%, transparent 50%),
            radial-gradient(ellipse at bottom right, rgba(255, 140, 26, 0.1) 0%, transparent 50%),
            var(--bg-overlay);
          z-index: -1;
        }

        /* ===== BACKGROUND ELEMENTS (SMALLER) ===== */
        .hero-bg-elements {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          z-index: -1;
          overflow: hidden;
        }

        .floating-element {
          position: absolute;
          font-size: 1.5rem; /* Reduced from 2.2rem */
          opacity: 0.3;
          animation: float 6s ease-in-out infinite;
          pointer-events: none;
          will-change: transform;
        }

        .element-1 {
          top: 20%;
          left: 10%;
          animation-delay: 0s;
        }
        .element-2 {
          top: 70%;
          right: 15%;
          animation-delay: 1s;
        }
        .element-3 {
          bottom: 30%;
          left: 20%;
          animation-delay: 2s;
        }
        .element-4 {
          top: 40%;
          right: 25%;
          animation-delay: 3s;
        }
        .element-5 {
          bottom: 60%;
          right: 40%;
          animation-delay: 4s;
        }

        /* ===== PARTICLES (SMALLER) ===== */
        .particles {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          z-index: -1;
        }

        .particle {
          position: absolute;
          width: 3px; /* Reduced from 4px */
          height: 3px;
          background: rgba(0, 255, 163, 0.6);
          border-radius: 50%;
          animation: particleFloat 8s linear infinite;
          will-change: transform;
          transform: translate3d(0, 0, 0);
        }

        .particle:nth-child(odd) {
          background: rgba(255, 140, 26, 0.6);
        }

        /* Particle positioning */
        .particle-1 {
          left: 10%;
          animation-delay: 0s;
        }
        .particle-2 {
          left: 20%;
          animation-delay: 1s;
        }
        .particle-3 {
          left: 30%;
          animation-delay: 2s;
        }
        .particle-4 {
          left: 40%;
          animation-delay: 3s;
        }
        .particle-5 {
          left: 50%;
          animation-delay: 4s;
        }
        .particle-6 {
          left: 60%;
          animation-delay: 5s;
        }
        .particle-7 {
          left: 70%;
          animation-delay: 6s;
        }
        .particle-8 {
          left: 80%;
          animation-delay: 7s;
        }
        .particle-9 {
          left: 90%;
          animation-delay: 8s;
        }
        .particle-10 {
          left: 15%;
          animation-delay: 2.5s;
        }
        .particle-11 {
          left: 25%;
          animation-delay: 3.5s;
        }
        .particle-12 {
          left: 35%;
          animation-delay: 4.5s;
        }
        .particle-13 {
          left: 45%;
          animation-delay: 5.5s;
        }
        .particle-14 {
          left: 55%;
          animation-delay: 6.5s;
        }
        .particle-15 {
          left: 65%;
          animation-delay: 7.5s;
        }

        /* ===== HERO CONTENT (SMALLER SPACING) ===== */
        .hero-content {
          max-width: 700px; /* Reduced from 1000px */
          z-index: 2;
          animation: fadeInUp 1s ease-out;
        }

        .hero-intro {
          margin-bottom: var(--spacing-xl); /* Reduced spacing */
        }

        /* ===== TYPOGRAPHY (SMALLER FONTS) ===== */
        .hero-greeting {
          font-size: var(--text-4xl); /* 3rem instead of 4.5rem */
          margin-bottom: var(--spacing-md); /* Reduced from 30px */
          font-weight: 700;
          line-height: 1.1;
          animation: slideInFromLeft 1s ease-out;
          letter-spacing: -0.02em;
        }

        .name-highlight {
          color: var(--primary-teal);
          text-shadow: var(--shadow-glow-teal);
          position: relative;
        }

        .wave-emoji {
          display: inline-block;
          animation: wave 2s ease-in-out infinite;
          margin-left: var(--spacing-sm);
          will-change: transform;
        }

        /* ===== ROLE WITH TYPING EFFECT (SMALLER) ===== */
        .hero-role {
          font-size: var(--text-2xl); /* 1.8rem instead of 2.5rem */
          margin-bottom: var(--spacing-md); /* Reduced from 25px */
          color: var(--primary-orange);
          font-weight: 600;
          height: 60px; /* Reduced from 90px */
          display: flex;
          justify-content: center;
          align-items: center;
          animation: slideInFromRight 1s ease-out 0.3s both;
        }

        .role-prefix {
          color: var(--text-primary);
          margin-right: var(--spacing-xs);
        }

        .dynamic-role {
          color: var(--primary-teal);
          position: relative;
          min-width: 250px; /* Reduced from 350px */
          text-align: left;
        }

        .cursor {
          color: var(--primary-orange);
          animation: blink 1s infinite;
          font-weight: normal;
        }

        /* ===== DESCRIPTION (SMALLER) ===== */
        .hero-description {
          font-size: var(--text-lg); /* 1.1rem instead of 1.4rem */
          line-height: 1.6;
          color: var(--text-secondary);
          margin-bottom: var(--spacing-xl); /* Reduced spacing */
          max-width: 600px; /* Reduced from 750px */
          margin-left: auto;
          margin-right: auto;
          animation: fadeInUp 1s ease-out 0.6s both;
        }

        .highlight {
          color: var(--primary-teal);
          font-weight: 500;
          text-shadow: 0 0 5px rgba(0, 255, 204, 0.3);
        }

        /* ===== ACTION BUTTONS (SMALLER) ===== */
        .hero-actions {
          display: flex;
          gap: var(--spacing-md);
          justify-content: center;
          margin-bottom: var(--spacing-2xl); /* Reduced spacing */
          flex-wrap: wrap;
          animation: fadeInUp 1s ease-out 0.9s both;
        }

        .cta-button {
          padding: 12px 25px; /* Reduced from 18px 35px */
          border: none;
          border-radius: 30px; /* Reduced from 50px */
          font-size: var(--text-base); /* 1rem */
          font-weight: 600;
          cursor: pointer;
          transition: all var(--transition-normal);
          display: flex;
          align-items: center;
          gap: var(--spacing-xs);
          text-decoration: none;
          min-width: 150px; /* Reduced from 180px */
          justify-content: center;
        }

        .cta-button.primary {
          background: linear-gradient(45deg, var(--primary-teal), var(--primary-orange));
          color: white;
          box-shadow: var(--shadow-button-primary);
        }

        .cta-button.primary:hover {
          transform: translateY(-3px) scale(1.03); /* Reduced scale */
          box-shadow: var(--shadow-button-hover);
          background: linear-gradient(45deg, var(--primary-orange), var(--primary-teal));
        }

        .cta-button.primary:focus {
          outline: 2px solid var(--primary-teal);
          outline-offset: 2px;
        }

        .cta-button.secondary {
          background: rgba(255, 255, 255, 0.08);
          color: var(--text-primary);
          border: 2px solid rgba(255, 255, 255, 0.2);
          backdrop-filter: blur(10px);
        }

        .cta-button.secondary:hover {
          border-color: var(--primary-teal);
          color: var(--primary-teal);
          background: rgba(0, 255, 204, 0.1);
          transform: translateY(-2px);
        }

        .cta-button.secondary:focus {
          outline: 2px solid var(--primary-teal);
          outline-offset: 2px;
        }

        .button-icon {
          font-size: 1.1rem; /* Reduced from 1.3rem */
        }

        /* ===== SOCIAL LINKS (SMALLER) ===== */
        .hero-social {
          display: flex;
          justify-content: center;
          gap: var(--spacing-lg);
          margin-bottom: var(--spacing-2xl); /* Reduced spacing */
          animation: fadeInUp 1s ease-out 1.2s both;
          flex-wrap: wrap;
        }

        .social-link {
          display: flex;
          align-items: center;
          gap: var(--spacing-xs);
          color: var(--text-muted);
          text-decoration: none;
          transition: all var(--transition-normal);
          padding: 8px 12px; /* Reduced from 12px 18px */
          border-radius: 20px;
          background: rgba(255, 255, 255, 0.06);
          backdrop-filter: blur(15px);
          border: 1px solid rgba(255, 255, 255, 0.1);
        }

        .social-link:hover {
          color: var(--primary-teal);
          transform: translateY(-2px);
          background: rgba(0, 255, 204, 0.12);
          border-color: rgba(0, 255, 204, 0.3);
        }

        .social-link:focus {
          outline: 2px solid var(--primary-teal);
          outline-offset: 2px;
        }

        .social-icon {
          font-size: 1.1rem; /* Reduced from 1.3rem */
        }

        .social-label {
          font-size: var(--text-xs);
          font-weight: 500;
        }

        /* ===== SCROLL INDICATOR (SMALLER) ===== */
        .scroll-indicator {
          position: absolute;
          bottom: var(--spacing-md); /* Reduced from 30px */
          left: 50%;
          transform: translateX(-50%);
          color: rgba(255, 255, 255, 0.7);
          cursor: pointer;
          animation: fadeInUp 1s ease-out 1.5s both;
          transition: color var(--transition-normal);
        }

        .scroll-indicator:hover {
          color: var(--primary-teal);
        }

        .scroll-indicator:focus {
          outline: 2px solid var(--primary-teal);
          outline-offset: 2px;
          border-radius: 4px;
        }

        .scroll-text {
          font-size: var(--text-xs);
          margin-bottom: var(--spacing-xs);
          font-weight: 500;
        }

        .scroll-arrow {
          font-size: 1.3rem; /* Reduced from 1.6rem */
          animation: bounce 2s infinite;
          will-change: transform;
        }

        /* ===== ANIMATIONS ===== */
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px); /* Reduced from 40px */
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes slideInFromLeft {
          from {
            opacity: 0;
            transform: translateX(-40px); /* Reduced from -60px */
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes slideInFromRight {
          from {
            opacity: 0;
            transform: translateX(40px); /* Reduced from 60px */
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes float {
          0%,
          100% {
            transform: translateY(0px) rotate(0deg);
          }
          50% {
            transform: translateY(-15px) rotate(8deg); /* Reduced movement */
          }
        }

        @keyframes wave {
          0%,
          100% {
            transform: rotate(0deg);
          }
          25% {
            transform: rotate(20deg);
          }
          75% {
            transform: rotate(-20deg);
          }
        }

        @keyframes blink {
          0%,
          50% {
            opacity: 1;
          }
          51%,
          100% {
            opacity: 0;
          }
        }

        @keyframes bounce {
          0%,
          20%,
          50%,
          80%,
          100% {
            transform: translateY(0);
          }
          40% {
            transform: translateY(-8px); /* Reduced from -12px */
          }
          60% {
            transform: translateY(-4px); /* Reduced from -6px */
          }
        }

        @keyframes particleFloat {
          0% {
            transform: translateY(100vh) rotate(0deg);
            opacity: 0;
          }
          10% {
            opacity: 1;
          }
          90% {
            opacity: 1;
          }
          100% {
            transform: translateY(-100px) rotate(360deg);
            opacity: 0;
          }
        }

        /* ===== ACCESSIBILITY ===== */
        @media (prefers-reduced-motion: reduce) {
          .floating-element,
          .particle,
          .wave-emoji,
          .scroll-arrow,
          .cursor {
            animation: none;
          }

          .cta-button:hover,
          .social-link:hover,
          .scroll-indicator:hover {
            transform: none;
          }

          .hero-content,
          .hero-greeting,
          .hero-role,
          .hero-description,
          .hero-actions,
          .hero-social,
          .scroll-indicator {
            animation: none;
          }
        }

        /* ===== RESPONSIVE DESIGN (SMALLER BREAKPOINTS) ===== */
        @media (max-width: 1024px) {
          .hero-greeting {
            font-size: 2.2rem; /* Further reduced */
          }

          .hero-role {
            font-size: 1.6rem;
          }

          .dynamic-role {
            min-width: 220px;
          }
        }

        @media (max-width: 768px) {
          .hero {
            height: 80vh; /* Further reduced height */
            padding: var(--spacing-sm);
          }

          .hero-content {
            max-width: 100%;
          }

          .hero-greeting {
            font-size: 2rem;
          }

          .hero-role {
            font-size: 1.4rem;
            height: 50px;
            flex-direction: column;
            gap: 5px;
          }

          .hero-description {
            font-size: 1rem;
          }

          .hero-actions {
            flex-direction: column;
            align-items: center;
            gap: var(--spacing-sm);
          }

          .cta-button {
            width: 220px; /* Reduced from 280px */
            padding: 12px 25px;
          }

          .hero-social {
            gap: var(--spacing-md);
          }

          .dynamic-role {
            min-width: 200px;
          }

          .floating-element {
            font-size: 1.2rem;
          }
        }

        @media (max-width: 480px) {
          .hero {
            height: 75vh; /* Even smaller on mobile */
            padding: 10px;
          }

          .hero-greeting {
            font-size: 1.8rem;
          }

          .hero-role {
            font-size: 1.2rem;
            height: auto;
            margin-bottom: var(--spacing-sm);
          }

          .hero-description {
            font-size: 0.95rem;
          }

          .dynamic-role {
            min-width: 180px;
          }

          .hero-social {
            flex-direction: column;
            gap: 10px;
          }

          .social-link {
            width: 180px;
            justify-content: center;
          }

          .floating-element {
            font-size: 1rem;
          }

          .cta-button {
            width: 200px;
          }
        }

        @media (max-width: 360px) {
          .hero-greeting {
            font-size: 1.6rem;
          }

          .hero-role {
            font-size: 1.1rem;
          }

          .dynamic-role {
            min-width: 160px;
          }
        }
      `}</style>
      <section
        id="home"
        className="hero"
        style={{
          backgroundImage: `url(${bgImage})`,
          backgroundPosition: `${50 + (mousePosition.x - 50) * 0.02}% ${
            50 + (mousePosition.y - 50) * 0.02
          }%`,
        }}
      >
        <div className="hero-inner">
          <div className="hero-overlay" />

          <div className="hero-bg-elements">
            <div className="floating-element element-1">⚛️</div>
            <div className="floating-element element-2">🚀</div>
            <div className="floating-element element-3">💻</div>
            <div className="floating-element element-4">✨</div>
            <div className="floating-element element-5">🎨</div>
          </div>

          <div className="particles">
            {[...Array(15)].map((_, i) => (
              <div key={i} className={`particle particle-${i + 1}`} />
            ))}
          </div>

          <div className="hero-content">
            <div className="hero-intro">
              <h1 className="hero-greeting">
                Hi, I'm <span className="name-highlight">Nani</span>
                <span className="wave-emoji">👋</span>
              </h1>
              <h2 className="hero-role">
                <span className="role-prefix">I'm a </span>
                <span className="dynamic-role">
                  {displayText}
                  <span className="cursor">|</span>
                </span>
              </h2>
              <p className="hero-description">
                I build <span className="highlight">modern web applications</span> with clean UI and smooth animations.
                Passionate about creating <span className="highlight">exceptional user experiences</span> using cutting-edge
                technologies.
              </p>
            </div>

            <div className="hero-actions">
              <button className="cta-button primary" onClick={() => scrollToSection("projects")}>
                <span className="button-icon">🚀</span>
                View My Work
              </button>
              <button className="cta-button secondary" onClick={() => scrollToSection("about")}>
                <span className="button-icon">👨‍💻</span>
                About Me
              </button>
            </div>

            <div className="hero-social">
              <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="social-link">
                <span className="social-icon">📁</span>
                <span className="social-label">GitHub</span>
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="social-link">
                <span className="social-icon">💼</span>
                <span className="social-label">LinkedIn</span>
              </a>
              <a href="mailto:naniworkholic369@gmail.com" className="social-link">
                <span className="social-icon">📧</span>
                <span className="social-label">Email</span>
              </a>
            </div>

            <div className="scroll-indicator" onClick={() => scrollToSection("projects")}>
              <div className="scroll-text">Scroll Down</div>
              <div className="scroll-arrow">↓</div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default Hero;
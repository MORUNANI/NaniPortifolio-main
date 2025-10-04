import React, { useState, useEffect } from "react";

function Projects() {
  const [visibleCards, setVisibleCards] = useState([]);

  // Projects data
  const projectsData = [
    {
      id: 1,
      icon: "🌐",
      title: "Portfolio Website",
      description: "Personal portfolio built with React and modern UI design.",
      technologies: ["React", "CSS3", "JavaScript", "Responsive"],
      githubUrl: "https://github.com/MORUNANI/NaniPortifolio",
      liveUrl: "https://nani-portifolio.vercel.app/", // Placeholder
      status: "Completed",
    },
    {
      id: 2,
      icon: "🛍️",
      title: "E-commerce App",
      description: "Full-stack app with shopping cart, authentication & payment.",
      technologies: ["Node.js", "MongoDB", "Express", "React", "Stripe"],
      githubUrl: "https://github.com/yourusername/ecommerce",
      liveUrl: "comming soon ..", // Placeholder
      status: "In Progress",
    },
    {
      id: 3,
      icon: "📊",
      title: "Dashboard Analytics",
      description: "Interactive dashboard with charts & API integration.",
      technologies: ["Vue.js", "Chart.js", "API", "D3.js"],
      githubUrl: "https://github.com/yourusername/dashboard",
      liveUrl: "comming soon", // Placeholder
      status: "Completed",
    },
  ];

  // Animation on scroll effect
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const cardId = parseInt(entry.target.dataset.cardId);
            setVisibleCards((prev) => [...new Set([...prev, cardId])]);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );

    const cards = document.querySelectorAll(".project-card");
    cards.forEach((card) => observer.observe(card));

    return () => {
      const cards = document.querySelectorAll(".project-card");
      cards.forEach((card) => observer.unobserve(card));
    };
  }, [projectsData]);

  // Handle project link clicks
  const handleProjectClick = (url, type) => {
    if (url) {
      window.open(url, "_blank", "noopener,noreferrer");
    } else {
      // A non-blocking notification is better than alert()
      const notification = document.createElement("div");
      notification.textContent = `${type} link is not available yet.`;
      notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background-color: #ff8c1a;
        color: white;
        padding: 15px;
        border-radius: 10px;
        z-index: 1001;
        box-shadow: 0 4px 15px rgba(0,0,0,0.2);
        opacity: 0;
        transition: opacity 0.3s ease;
      `;
      document.body.appendChild(notification);
      setTimeout(() => (notification.style.opacity = 1), 10);
      setTimeout(() => {
        notification.style.opacity = 0;
        setTimeout(() => document.body.removeChild(notification), 300);
      }, 3000);
    }
  };

  return (
    <>
      <style>{`
        /* ===== PROJECTS SECTION (SMALLER SIZING) ===== */
        :root {
          /* Projects Colors */
          --projects-primary: #00ffa3;
          --projects-secondary: #ff8c1a;
          --projects-accent: #ffb84d;
          --projects-bg-start: #0a0f1c;
          --projects-bg-end: #1f3c46;
          --projects-text: #ffffff;
          --projects-text-muted: #dddddd;
          
          /* Smaller Projects Spacing */
          --projects-spacing-xs: 8px;
          --projects-spacing-sm: 12px;
          --projects-spacing-md: 20px;
          --projects-spacing-lg: 25px;
          --projects-spacing-xl: 30px;
          --projects-spacing-2xl: 40px;
          
          /* Smaller Projects Typography */
          --projects-text-xs: 0.75rem;
          --projects-text-sm: 0.85rem;
          --projects-text-base: 1rem;
          --projects-text-lg: 1.1rem;
          --projects-text-xl: 1.4rem;
          --projects-text-2xl: 1.8rem;
          --projects-text-3xl: 2rem;
          
          /* Projects Shadows */
          --projects-glow: 0 0 15px rgba(0, 255, 163, 0.3);
          --projects-card-shadow: 0 15px 30px rgba(0, 0, 0, 0.4);
          --projects-card-hover-shadow: 0 0 25px rgba(255, 140, 26, 0.2);
        }

        /* ===== PROJECTS SECTION ===== */
        .projects {
          padding: 60px 15px; /* Reduced from 80px 20px */
          text-align: center;
          color: var(--projects-text);
          background: linear-gradient(to bottom, var(--projects-bg-start) 0%, var(--projects-bg-end) 100%);
          min-height: 100vh;
          position: relative;
          font-family: 'Poppins', 'Segoe UI', 'Roboto', sans-serif;
        }

        /* ===== BACKGROUND PATTERN ENHANCEMENT ===== */
        .projects::before {
          content: "";
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: 
            radial-gradient(circle at 10% 20%, rgba(255, 140, 26, 0.08) 0%, transparent 50%),
            radial-gradient(circle at 90% 80%, rgba(31, 60, 70, 0.15) 0%, transparent 50%);
          z-index: 0;
        }

        .projects > * {
          position: relative;
          z-index: 1;
        }

        /* ===== SECTION TITLE ===== */
        .projects .section-title {
          font-size: var(--projects-text-3xl); /* 2rem instead of 2.5rem */
          margin-bottom: var(--projects-spacing-2xl); /* Reduced from 60px */
          color: var(--projects-primary);
          text-transform: uppercase;
          letter-spacing: 2px; /* Reduced from 3px */
          font-weight: 700;
          text-shadow: var(--projects-glow);
          animation: fadeInUp 0.8s ease-out;
        }

        /* ===== PROJECTS GRID ===== */
        .projects-list {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); /* Reduced from 320px */
          gap: var(--projects-spacing-xl); /* Reduced from 40px */
          max-width: 1000px; /* Reduced from 1200px */
          margin: 0 auto;
          padding: 0 var(--projects-spacing-md);
        }

        /* ===== PROJECT CARDS ===== */
        .project-card {
          background: rgba(255, 255, 255, 0.08);
          border: 1px solid rgba(255, 255, 255, 0.15);
          padding: var(--projects-spacing-xl) var(--projects-spacing-lg); /* Reduced from 40px 30px */
          border-radius: 15px; /* Reduced from 20px */
          transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
          backdrop-filter: blur(10px);
          position: relative;
          overflow: hidden;
          will-change: transform;
          opacity: 0;
          transform: translateY(30px);
        }
        
        .project-card.visible {
            opacity: 1;
            transform: translateY(0);
            transition: opacity 0.6s ease-out, transform 0.6s ease-out;
        }

        /* ===== CARD HOVER EFFECT ===== */
        .project-card:hover {
          transform: translateY(-10px) scale(1.02); /* Reduced movement from -15px */
          box-shadow: 
            var(--projects-card-shadow),
            var(--projects-card-hover-shadow);
          border-color: var(--projects-secondary);
          background: rgba(255, 255, 255, 0.12);
        }

        /* ===== PROJECT ICON ===== */
        .project-icon {
          font-size: 2.5rem; /* Reduced from 3rem */
          display: block;
          margin-bottom: var(--projects-spacing-md); /* Reduced from 20px */
          opacity: 0.8;
          transition: transform 0.3s ease;
        }

        .project-card:hover .project-icon {
          transform: scale(1.1);
        }

        /* ===== PROJECT TITLES ===== */
        .project-card h3 {
          font-size: var(--projects-text-xl); /* 1.4rem instead of 1.8rem */
          margin-bottom: var(--projects-spacing-md); /* Reduced from 20px */
          color: var(--projects-accent);
          font-weight: 600;
          line-height: 1.2;
          transition: all 0.3s ease;
        }

        .project-card:hover h3 {
          color: var(--projects-secondary);
          text-shadow: 0 0 8px rgba(255, 140, 26, 0.4); /* Reduced glow */
          transform: translateY(-2px);
        }

        /* ===== PROJECT DESCRIPTIONS ===== */
        .project-card p {
          font-size: var(--projects-text-base); /* 1rem instead of 1.1rem */
          color: var(--projects-text-muted);
          line-height: 1.5; /* Reduced from 1.6 */
          margin-bottom: var(--projects-spacing-md); /* Reduced from 25px */
          transition: color 0.3s ease;
        }

        .project-card:hover p {
          color: var(--projects-text);
        }

        /* ===== PROJECT TECHNOLOGIES ===== */
        .project-tech {
          display: flex;
          flex-wrap: wrap;
          gap: 6px; /* Reduced from 8px */
          justify-content: center;
          margin-top: var(--projects-spacing-md); /* Reduced from 20px */
          margin-bottom: var(--projects-spacing-lg);
        }

        .tech-tag {
          background: rgba(255, 140, 26, 0.2);
          color: var(--projects-secondary);
          padding: 4px 10px; /* Reduced from 5px 12px */
          border-radius: 15px; /* Reduced from 20px */
          font-size: var(--projects-text-xs); /* 0.75rem instead of 0.85rem */
          font-weight: 500;
          border: 1px solid rgba(255, 140, 26, 0.3);
          transition: all 0.3s ease;
        }

        .project-card:hover .tech-tag {
          background: rgba(255, 140, 26, 0.3);
          border-color: var(--projects-secondary);
          transform: translateY(-1px);
        }
        
        /* Project Status Badge */
        .project-status {
            position: absolute;
            top: 15px;
            right: -40px;
            background-color: var(--projects-primary);
            color: #0a0f1c;
            padding: 5px 40px;
            font-size: 0.75rem;
            font-weight: bold;
            transform: rotate(45deg);
            box-shadow: 0 2px 10px rgba(0,0,0,0.2);
        }
        .project-status.in-progress {
            background-color: var(--projects-secondary);
        }

        /* Project Actions */
        .project-actions {
            display: flex;
            justify-content: center;
            gap: 15px;
            margin-top: auto;
        }

        .project-btn {
            background: transparent;
            border: 1px solid var(--projects-primary);
            color: var(--projects-primary);
            padding: 8px 18px;
            border-radius: 20px;
            font-size: 0.8rem;
            font-weight: 600;
            cursor: pointer;
            transition: all 0.3s ease;
            display: flex;
            align-items: center;
            gap: 8px;
        }

        .project-btn.secondary {
            border-color: var(--projects-accent);
            color: var(--projects-accent);
        }

        .project-btn:hover {
            background-color: var(--projects-primary);
            color: #0a0f1c;
            transform: translateY(-2px);
        }

        .project-btn.secondary:hover {
            background-color: var(--projects-accent);
        }
        
        .projects-footer {
            margin-top: var(--projects-spacing-2xl);
            animation: fadeInUp 0.8s ease-out 0.5s both;
        }

        .projects-note {
            font-size: var(--projects-text-lg);
            color: var(--projects-text-muted);
        }


        /* ===== RESPONSIVE DESIGN ===== */
        @media (max-width: 768px) {
          .projects {
            padding: 45px 12px;
          }
          .projects .section-title {
            font-size: 1.6rem;
            margin-bottom: var(--projects-spacing-lg);
          }
          .projects-list {
            grid-template-columns: 1fr;
            gap: var(--projects-spacing-lg);
          }
        }
      `}</style>
      <section className="projects" id="projects">
        <h2 className="section-title">My Projects</h2>
        <div className="projects-list">
          {projectsData.map((project, index) => (
            <div
              key={project.id}
              className={`project-card ${visibleCards.includes(project.id) ? "visible" : ""}`}
              data-card-id={project.id}
              style={{ transitionDelay: `${index * 0.15}s` }}
            >
              <div className={`project-status ${project.status.toLowerCase().replace(" ", "-")}`}>
                {project.status}
              </div>

              <div className="project-icon">{project.icon}</div>

              <h3>{project.title}</h3>

              <p>{project.description}</p>

              <div className="project-tech">
                {project.technologies.map((tech, techIndex) => (
                  <span key={techIndex} className="tech-tag">
                    {tech}
                  </span>
                ))}
              </div>

              <div className="project-actions">
                <button
                  className="project-btn primary"
                  onClick={() => handleProjectClick(project.liveUrl, "Live Demo")}
                >
                  <span className="btn-icon">🚀</span>
                  Live Demo
                </button>
                <button
                  className="project-btn secondary"
                  onClick={() => handleProjectClick(project.githubUrl, "GitHub")}
                >
                  <span className="btn-icon">📁</span>
                  Source Code
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="projects-footer">
          <p className="projects-note">More exciting projects coming soon! 🚀</p>
        </div>
      </section>
    </>
  );
}

export default Projects;
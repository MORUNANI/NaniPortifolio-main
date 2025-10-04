import React, { useState, useEffect } from "react";
import { Link } from "react-scroll";

function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  const navItems = [
 
  ];

  // Effect for changing navbar style on scroll
  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      setIsScrolled(scrollTop > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Effect for managing mobile menu state and body overflow
  useEffect(() => {
    const handleDocumentClick = (event) => {
      const isClickInsideNavbar = event.target.closest(".navbar");
      const isToggleClick = event.target.closest(".mobile-menu-toggle");

      // Close the menu only if it's open and the click is outside the navbar
      if (isMobileMenuOpen && !isClickInsideNavbar) {
        setIsMobileMenuOpen(false);
      }
    };

    if (isMobileMenuOpen) {
      document.body.classList.add("mobile-menu-open");
      document.addEventListener("mousedown", handleDocumentClick);
    } else {
      document.body.classList.remove("mobile-menu-open");
      document.removeEventListener("mousedown", handleDocumentClick);
    }

    return () => {
      document.removeEventListener("mousedown", handleDocumentClick);
    };
  }, [isMobileMenuOpen]);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const handleSetActive = (to) => {
    setActiveSection(to);
  };

  return (
    <>
      <style>{`
        /* Navbar Container */
        .navbar {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 15px 50px;
          background: rgba(10, 15, 28, 0.85);
          backdrop-filter: blur(20px);
          border-bottom: 1px solid rgba(0, 255, 204, 0.1);
          position: fixed;
          top: 0;
          width: 100%;
          z-index: 1000;
          transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
          box-shadow: 0 2px 20px rgba(0, 0, 0, 0.1);
          box-sizing: border-box;
        }

        .navbar.scrolled {
          background: rgba(10, 15, 28, 0.95);
          padding: 12px 50px;
          border-bottom-color: rgba(0, 255, 204, 0.2);
          box-shadow: 0 5px 30px rgba(0, 0, 0, 0.2);
        }

        /* Logo Section */
        .navbar-brand {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
        }

        .logo {
          font-size: 2rem;
          font-weight: 800;
          letter-spacing: 2px;
          color: #00ffcc;
          text-shadow: 0 0 15px rgba(0, 255, 204, 0.4);
          cursor: pointer;
          margin: 0;
          display: flex;
          align-items: center;
          gap: 8px;
          transition: all 0.3s ease;
          line-height: 1;
        }

        .logo:hover {
          transform: scale(1.05);
          text-shadow: 0 0 20px rgba(0, 255, 204, 0.6);
        }

        .logo-icon {
          font-size: 1.5rem;
          animation: pulse 2s infinite;
        }

        .logo-dot {
          color: #ff8c1a;
          font-size: 2.5rem;
          line-height: 0.8;
        }

        .logo-subtitle {
          font-size: 0.75rem;
          color: rgba(255, 255, 255, 0.6);
          letter-spacing: 1px;
          margin-top: 2px;
          font-weight: 500;
        }

        /* Desktop Navigation */
        .desktop-nav {
          list-style: none;
          display: flex;
          gap: 40px;
          margin: 0;
          padding: 0;
        }

        .nav-links li {
          position: relative;
          font-size: 1rem;
          cursor: pointer;
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .nav-links li a {
          color: rgba(255, 255, 255, 0.8);
          text-decoration: none;
          font-weight: 500;
          padding: 10px 0;
          display: flex;
          align-items: center;
          gap: 8px;
          transition: all 0.3s ease;
          letter-spacing: 0.5px;
        }

        .nav-links li:hover a,
        .nav-links li.active a {
          color: #00ffcc;
          text-shadow: 0 0 8px rgba(0, 255, 204, 0.3);
        }

        .nav-icon {
          font-size: 1.1rem;
          opacity: 0.8;
          transition: all 0.3s ease;
        }

        .nav-links li:hover .nav-icon,
        .nav-links li.active .nav-icon {
          opacity: 1;
          transform: scale(1.1);
        }

        /* Active/Hover Effects */
        .nav-links li::after {
          content: "";
          position: absolute;
          left: 0;
          bottom: -2px;
          width: 0;
          height: 2px;
          background: linear-gradient(90deg, #00ffcc, #ff8c1a);
          transition: width 0.4s cubic-bezier(0.4, 0, 0.2, 1);
          border-radius: 2px;
          box-shadow: 0 0 10px rgba(0, 255, 204, 0.4);
        }

        .nav-links li:hover::after,
        .nav-links li.active::after {
          width: 100%;
        }

        .nav-links li.active::after {
          box-shadow: 0 0 15px rgba(0, 255, 204, 0.6);
        }

        /* Navbar Actions */
        .navbar-actions {
          display: flex;
          align-items: center;
          gap: 20px;
        }

        .theme-toggle {
          background: rgba(255, 255, 255, 0.1);
          border: 1px solid rgba(255, 255, 255, 0.2);
          border-radius: 50%;
          width: 45px;
          height: 45px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 1.2rem;
          cursor: pointer;
          transition: all 0.3s ease;
          backdrop-filter: blur(10px);
        }

        .theme-toggle:hover {
          background: rgba(0, 255, 204, 0.1);
          border-color: rgba(0, 255, 204, 0.3);
          transform: rotate(180deg) scale(1.1);
        }

        .cta-button {
          background: linear-gradient(135deg, #00ffcc, #ff8c1a);
          border: none;
          border-radius: 25px;
          padding: 12px 24px;
          color: white;
          text-decoration: none;
          font-weight: 600;
          font-size: 0.9rem;
          display: flex;
          align-items: center;
          gap: 8px;
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          box-shadow: 0 4px 15px rgba(0, 255, 204, 0.2);
          letter-spacing: 0.5px;
        }

        .cta-button:hover {
          transform: translateY(-2px) scale(1.05);
          box-shadow: 0 8px 25px rgba(0, 255, 204, 0.4);
          background: linear-gradient(135deg, #ff8c1a, #00ffcc);
        }

        .cta-icon {
          font-size: 1rem;
        }

        /* Mobile Menu Toggle */
        .mobile-menu-toggle {
          display: none;
          flex-direction: column;
          justify-content: space-between;
          width: 30px;
          height: 20px;
          background: transparent;
          border: none;
          cursor: pointer;
          padding: 0;
          z-index: 1001;
        }

        .mobile-menu-toggle span {
          display: block;
          width: 100%;
          height: 2px;
          background: #00ffcc;
          border-radius: 2px;
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          transform-origin: center;
        }

        .mobile-menu-toggle.active span:nth-child(1) {
          transform: rotate(45deg) translate(6px, 6px);
        }

        .mobile-menu-toggle.active span:nth-child(2) {
          opacity: 0;
          transform: scaleX(0);
        }

        .mobile-menu-toggle.active span:nth-child(3) {
          transform: rotate(-45deg) translate(6px, -6px);
        }

        /* Mobile Navigation Overlay */
        .mobile-nav-overlay {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: 100vh;
          background: rgba(10, 15, 28, 0.98);
          backdrop-filter: blur(20px);
          display: flex;
          align-items: center;
          justify-content: center;
          opacity: 0;
          visibility: hidden;
          transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
          z-index: 1000;
        }

        .mobile-nav-overlay.active {
          opacity: 1;
          visibility: visible;
        }

        .mobile-nav {
          list-style: none;
          padding: 0;
          margin: 0;
          text-align: center;
          animation: fadeInUp 0.6s ease-out;
        }

        .mobile-nav li {
          margin: 30px 0;
          transform: translateY(30px);
          opacity: 0;
          animation: slideInUp 0.6s ease-out forwards;
        }

        .mobile-nav li:nth-child(1) {
          animation-delay: 0.1s;
        }
        .mobile-nav li:nth-child(2) {
          animation-delay: 0.2s;
        }
        .mobile-nav li:nth-child(3) {
          animation-delay: 0.3s;
        }
        .mobile-nav li:nth-child(4) {
          animation-delay: 0.4s;
        }
        .mobile-nav li:nth-child(5) {
          animation-delay: 0.5s;
        }

        .mobile-nav li a {
          color: rgba(255, 255, 255, 0.8);
          text-decoration: none;
          font-size: 1.8rem;
          font-weight: 600;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 15px;
          transition: all 0.3s ease;
          padding: 15px;
          border-radius: 15px;
        }

        .mobile-nav li:hover a,
        .mobile-nav li.active a {
          color: #00ffcc;
          background: rgba(0, 255, 204, 0.1);
          text-shadow: 0 0 15px rgba(0, 255, 204, 0.4);
        }

        .mobile-nav .nav-icon {
          font-size: 1.5rem;
        }

        .mobile-cta {
          margin-top: 50px !important;
        }

        .mobile-cta-button {
          background: linear-gradient(135deg, #00ffcc, #ff8c1a);
          border: none;
          border-radius: 30px;
          padding: 18px 40px;
          color: white !important;
          font-weight: 600;
          font-size: 1.1rem !important;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 12px;
          text-decoration: none;
          box-shadow: 0 8px 25px rgba(0, 255, 204, 0.3);
          transition: all 0.3s ease;
        }

        .mobile-cta-button:hover {
          transform: translateY(-3px) scale(1.05);
          box-shadow: 0 12px 35px rgba(0, 255, 204, 0.4);
        }

        /* Animations */
        @keyframes pulse {
          0%,
          100% {
            opacity: 1;
          }
          50% {
            opacity: 0.7;
          }
        }

        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes slideInUp {
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        /* Responsive Design */
        @media (max-width: 768px) {
          .navbar {
            padding: 15px 20px;
          }

          .navbar.scrolled {
            padding: 12px 20px;
          }

          .desktop-nav,
          .navbar-actions {
            display: none;
          }

          .mobile-menu-toggle {
            display: flex;
          }

          .logo {
            font-size: 1.8rem;
          }

          .logo-subtitle {
            display: none;
          }
        }

        @media (max-width: 480px) {
          .navbar {
            padding: 15px 15px;
          }

          .logo {
            font-size: 1.6rem;
          }

          .mobile-nav li a {
            font-size: 1.5rem;
          }
        }

        /* Smooth scrolling for the whole page */
        html {
          scroll-behavior: smooth;
        }

        /* Hide scrollbar during mobile menu */
        body.mobile-menu-open {
          overflow: hidden;
        }
      `}</style>
      <nav className={`navbar ${isScrolled ? "scrolled" : ""}`}>
        <div className="navbar-brand">
          <h1 className="logo">
            <span className="logo-icon">⚡</span>
            Nani
            <span className="logo-dot">.</span>
          </h1>
          <div className="logo-subtitle">Frontend Developer</div>
        </div>
        <ul className="nav-links desktop-nav">
          {navItems.map((item, index) => (
            <li key={index} className={activeSection === item.to ? "active" : ""}>
              <Link
                to={item.to}
                spy={true}
                smooth={true}
                duration={500}
                offset={-700}
                onSetActive={handleSetActive}
              >
                <span className="nav-icon">{item.icon}</span>
                <span className="nav-text">{item.name}</span>
              </Link>
            </li>
          ))}
        </ul>
        <div className="navbar-actions">
          <button className="theme-toggle" title="Toggle Theme">
            🌙
          </button>
          <a href="#contact" className="cta-button">
            <span className="cta-icon">🚀</span>
            Hire Me
          </a>
        </div>
        <button
          className={`mobile-menu-toggle ${isMobileMenuOpen ? "active" : ""}`}
          onClick={toggleMobileMenu}
          aria-label="Toggle mobile menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
        <div className={`mobile-nav-overlay ${isMobileMenuOpen ? "active" : ""}`}>
          <ul className="mobile-nav">
            {navItems.map((item, index) => (
              <li key={index} className={activeSection === item.to ? "active" : ""}>
                <Link
                  to={item.to}
                  spy={true}
                  smooth={true}
                  duration={500}
                  offset={-70}
                  onSetActive={handleSetActive}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  <span className="nav-icon">{item.icon}</span>
                  <span className="nav-text">{item.name}</span>
                </Link>
              </li>
            ))}
            <li className="mobile-cta">
              <a href="#contact" className="mobile-cta-button" onClick={() => setIsMobileMenuOpen(false)}>
                <span className="cta-icon">🚀</span>
                Let's Work Together
              </a>
            </li>
          </ul>
        </div>
      </nav>
    </>
  );
}

export default Navbar;
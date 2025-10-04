import React from "react";

function Footer() {
  return (
    <>
      <style>{`
        .footer {
          background: #0a0a0a;
          color: #aaa;
          text-align: center;
          padding: 20px;
          margin-top: 40px;
          font-family: 'Poppins', sans-serif;
        }

        .footer p {
          margin-bottom: 10px;
          font-size: 14px;
        }

        .footer-links {
          display: flex;
          justify-content: center;
          gap: 20px;
        }

        .footer-links a {
          color: #00ffcc;
          text-decoration: none;
          font-size: 14px;
          transition: 0.3s;
        }

        .footer-links a:hover {
          color: white;
        }
      `}</style>
      <footer className="footer">
        <p>© {new Date().getFullYear()} Nani. All Rights Reserved.</p>
        <div className="footer-links">
          <a href="https://github.com/MoruNani" target="_blank" rel="noreferrer">
            GitHub
          </a>
          <a href="https://www.linkedin.com/in/MoruNani/" target="_blank" rel="noreferrer">
            LinkedIn
          </a>
          <a href="mailto:naniworkholic369@gmail.com">Email</a>
        </div>
      </footer>
    </>
  );
}

export default Footer;
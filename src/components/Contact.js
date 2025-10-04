import React, { useState, useEffect } from "react";

export function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState("");

  // --- These are your actual EmailJS credentials ---
  const SERVICE_ID = "service_tqbo5s2"; // Updated Service ID
  const TEMPLATE_ID = "template_8nwvgxa";
  const PUBLIC_KEY = "i46Sj5JBTyLBt4oGk"; // This is your Public Key

  useEffect(() => {
    // Dynamically load the EmailJS SDK to make this component self-contained
    const script = document.createElement("script");
    script.src = "https://cdn.jsdelivr.net/npm/@emailjs/browser@4/dist/email.min.js";
    script.async = true;
    document.body.appendChild(script);

    script.onload = () => {
      // Initialize EmailJS once the script is loaded using the new method
      if (PUBLIC_KEY) {
        window.emailjs.init({
          publicKey: PUBLIC_KEY,
        });
      }
    };

    // Cleanup function to remove the script when the component unmounts
    return () => {
      if (document.body.contains(script)) {
        document.body.removeChild(script);
      }
    };
  }, [PUBLIC_KEY]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.subject || !formData.message) {
      setSubmitStatus("error");
      setTimeout(() => setSubmitStatus(""), 5000);
      return;
    }
    setIsSubmitting(true);
    setSubmitStatus("");

    try {
      if (window.emailjs) {
        await window.emailjs.send(SERVICE_ID, TEMPLATE_ID, {
          from_name: formData.name,
          from_email: formData.email,
          subject: formData.subject,
          message: formData.message,
        });
        setSubmitStatus("success");
        setFormData({ name: "", email: "", subject: "", message: "" });
      } else {
        throw new Error("EmailJS SDK not loaded.");
      }
    } catch (error) {
      console.error("Email send failed:", error);
      setSubmitStatus("error");
    } finally {
      setIsSubmitting(false);
      setTimeout(() => setSubmitStatus(""), 5000);
    }
  };

  return (
    <>
      <style>{`
        /* Add a modern font like Poppins */
        @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&display=swap');

        /* Contact Section */
        body {
            margin: 0;
            background-color: #0a0f1c; /* Set a base background color */
        }
        .contact {
          padding: 80px 20px;
          background: linear-gradient(135deg, #0a0f1c 0%, #1a1a2e 50%, #16213e 100%);
          color: white;
          position: relative;
          overflow-x: hidden;
          min-height: 100vh;
          display: flex;
          align-items: center;
          font-family: 'Poppins', sans-serif;
          box-sizing: border-box;
        }

        /* Background Elements */
        .contact::before {
          content: "";
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: 
            radial-gradient(circle at 20% 30%, rgba(0, 255, 204, 0.1) 0%, transparent 50%),
            radial-gradient(circle at 80% 70%, rgba(255, 140, 26, 0.1) 0%, transparent 50%);
          z-index: 0;
        }

        /* Container */
        .contact-container {
          max-width: 540px; /* <-- Further reduced max-width */
          margin: 0 auto;
          position: relative;
          z-index: 1;
          width: 100%;
        }

        /* Header Section */
        .contact-header {
          text-align: center;
          margin-bottom: 45px; /* <-- Reduced margin */
          animation: fadeInUp 0.8s ease-out;
        }

        .section-title {
          font-size: 2.7rem; /* <-- Slightly smaller title */
          margin-bottom: 15px;
          color: #00ffcc;
          font-weight: 700;
          line-height: 1.2;
          text-shadow: 0 0 20px rgba(0, 255, 204, 0.3);
        }

        .section-title::after {
          content: ".";
          color: #ff8c1a;
          font-size: 3.2rem; /* <-- Adjusted size */
        }

        .contact-subtitle {
          font-size: 1rem; /* <-- Slightly smaller subtitle */
          color: #e0e0e0;
          line-height: 1.6;
          max-width: 450px;
          margin: 0 auto;
        }

        /* Form Wrapper */
        .contact-form-wrapper {
          background: rgba(255, 255, 255, 0.08);
          backdrop-filter: blur(15px);
          -webkit-backdrop-filter: blur(15px);
          border: 1px solid rgba(255, 255, 255, 0.15);
          border-radius: 22px; /* <-- Adjusted radius */
          padding: 32px; /* <-- Reduced padding */
          box-shadow: 
            0 18px 35px rgba(0, 0, 0, 0.3),
            inset 0 1px 0 rgba(255, 255, 255, 0.1);
          position: relative;
          overflow: hidden;
          animation: slideInUp 0.8s ease-out 0.2s both;
        }

        .contact-form-wrapper::before {
          content: "";
          position: absolute;
          top: -2px;
          left: -2px;
          right: -2px;
          bottom: -2px;
          background: linear-gradient(45deg, #00ffcc, #ff8c1a, #00ffcc);
          border-radius: 22px;
          z-index: -1;
          opacity: 0;
          transition: opacity 0.3s ease;
        }

        .contact-form-wrapper:hover::before {
          opacity: 0.1;
        }

        /* Form Styles */
        .contact-form {
          width: 100%;
        }

        /* Form Row */
        .form-row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 18px; /* <-- Reduced gap */
          margin-bottom: 18px; /* <-- Reduced margin */
        }

        /* Form Groups */
        .form-group {
          margin-bottom: 22px; /* <-- Reduced margin */
        }

        .form-group label {
          display: block;
          margin-bottom: 7px; /* <-- Reduced margin */
          color: #00ffcc;
          font-weight: 600;
          font-size: 0.9rem; /* <-- Slightly smaller label */
          letter-spacing: 0.5px;
        }

        /* Input Styles */
        .form-group input,
        .form-group select,
        .form-group textarea {
          width: 100%;
          padding: 14px 16px; /* <-- Adjusted padding */
          background: rgba(255, 255, 255, 0.05);
          border: 2px solid rgba(255, 255, 255, 0.1);
          border-radius: 10px; /* <-- Slightly smaller radius */
          color: white;
          font-size: 0.9rem; /* <-- Slightly smaller font */
          font-family: inherit;
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          box-sizing: border-box;
          outline: none;
        }

        .form-group input:focus,
        .form-group select:focus,
        .form-group textarea:focus {
          border-color: #00ffcc;
          background: rgba(255, 255, 255, 0.1);
          box-shadow: 
            0 0 0 3px rgba(0, 255, 204, 0.1),
            0 5px 15px rgba(0, 0, 0, 0.2);
          transform: translateY(-2px);
        }

        .form-group input::placeholder,
        .form-group textarea::placeholder {
          color: rgba(255, 255, 255, 0.5);
          font-style: italic;
        }

        /* Select Dropdown */
        .form-group select {
          cursor: pointer;
          appearance: none;
          -webkit-appearance: none;
          background-image: url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' fill='%2300ffcc' viewBox='0 0 16 16'%3e%3cpath d='m7.247 4.86-4.796 5.481c-.566.647-.106 1.659.753 1.659h9.592a1 1 0 0 0 .753-1.659l-4.796-5.48a1 1 0 0 0-1.506 0z'/%3e%3c/svg%3e");
          background-repeat: no-repeat;
          background-position: right 15px center;
          background-size: 14px;
          padding-right: 40px;
        }

        .form-group select option {
          background: #1a1a2e;
          color: white;
          padding: 10px;
        }

        /* Textarea */
        .form-group textarea {
          resize: vertical;
          min-height: 110px; /* <-- Reduced height */
          line-height: 1.6;
        }

        /* Submit Button */
        .submit-btn {
          width: 100%;
          padding: 15px 22px; /* <-- Adjusted padding */
          background: linear-gradient(135deg, #00ffcc 0%, #ff8c1a 100%);
          border: none;
          border-radius: 50px;
          color: #16213e;
          font-size: 0.95rem; /* <-- Adjusted font size */
          font-weight: 700;
          cursor: pointer;
          transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          margin-top: 18px;
          text-transform: uppercase;
          letter-spacing: 1px;
          box-shadow: 0 7px 22px rgba(0, 255, 204, 0.3);
          position: relative;
          overflow: hidden;
        }

        .submit-btn::before {
          content: "";
          position: absolute;
          top: 0;
          left: -100%;
          width: 100%;
          height: 100%;
          background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.2), transparent);
          transition: left 0.5s;
        }
        
        .submit-btn:hover:not(:disabled)::before {
          left: 100%;
        }

        .submit-btn:hover:not(:disabled) {
          transform: translateY(-3px);
          box-shadow: 0 10px 30px rgba(0, 255, 204, 0.4);
          background: linear-gradient(135deg, #ff8c1a 0%, #00ffcc 100%);
        }

        .submit-btn:active:not(:disabled) {
          transform: translateY(-1px);
          box-shadow: 0 5px 18px rgba(0, 255, 204, 0.3);
        }

        .submit-btn:disabled {
          opacity: 0.7;
          cursor: not-allowed;
          transform: none;
          box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
        }

        .btn-icon {
          font-size: 1.1rem; /* <-- Adjusted size */
          animation: pulse 2s infinite;
        }
        
        .submit-btn:disabled .btn-icon {
          animation: none;
        }

        /* Loading Spinner */
        .loading-spinner {
          width: 20px; /* <-- Adjusted size */
          height: 20px; /* <-- Adjusted size */
          border: 3px solid rgba(255, 255, 255, 0.3);
          border-top: 3px solid white;
          border-radius: 50%;
          animation: spin 1s linear infinite;
        }

        /* Status Messages */
        .status-message {
          margin-top: 18px; /* <-- Reduced margin */
          padding: 14px 16px; /* <-- Adjusted padding */
          border-radius: 10px;
          display: flex;
          align-items: center;
          gap: 9px; /* <-- Reduced gap */
          font-weight: 500;
          font-size: 0.85rem; /* <-- Adjusted font size */
          animation: slideInUp 0.5s ease-out;
        }

        .status-message.success {
          background: rgba(34, 197, 94, 0.15);
          border: 2px solid rgba(34, 197, 94, 0.3);
          color: #22c55e;
          box-shadow: 0 5px 15px rgba(34, 197, 94, 0.1);
        }

        .status-message.error {
          background: rgba(239, 68, 68, 0.15);
          border: 2px solid rgba(239, 68, 68, 0.3);
          color: #ef4444;
          box-shadow: 0 5px 15px rgba(239, 68, 68, 0.1);
        }

        .status-icon {
          font-size: 1.2rem; /* <-- Adjusted size */
          animation: bounce 0.6s ease-out;
        }

        /* Alternative Contact Section */
        .alternative-contact {
          text-align: center;
          margin-top: 45px; /* <-- Reduced margin */
          padding-top: 25px; /* <-- Reduced padding */
          border-top: 1px solid rgba(255, 255, 255, 0.1);
          animation: fadeInUp 0.8s ease-out 0.4s both;
        }

        .alternative-contact p {
          font-size: 0.95rem; /* <-- Adjusted font size */
          color: #ccc;
          margin-bottom: 18px; /* <-- Reduced margin */
        }

        .direct-contact {
          display: flex;
          justify-content: center;
          gap: 18px; /* <-- Reduced gap */
          flex-wrap: wrap;
        }

        .contact-direct {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 10px 18px; /* <-- Adjusted padding */
          background: rgba(0, 255, 204, 0.08);
          border: 2px solid rgba(0, 255, 204, 0.2);
          border-radius: 30px;
          color: #00ffcc;
          text-decoration: none;
          font-weight: 500;
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          backdrop-filter: blur(10px);
          -webkit-backdrop-filter: blur(10px);
          font-size: 0.85rem; /* <-- Adjusted font size */
        }

        .contact-direct:hover {
          background: rgba(0, 255, 204, 0.15);
          border-color: #00ffcc;
          transform: translateY(-3px);
          box-shadow: 0 8px 20px rgba(0, 255, 204, 0.2);
          color: white;
        }

        /* Animations */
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
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        @keyframes spin {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }
        @keyframes pulse {
          0%,
          100% {
            transform: scale(1);
          }
          50% {
            transform: scale(1.1);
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
            transform: translateY(-10px);
          }
          60% {
            transform: translateY(-5px);
          }
        }

        /* Responsive Design */
        @media (max-width: 768px) {
          .contact {
            padding: 80px 15px;
          }
          .section-title {
            font-size: 2.5rem;
          }
          .contact-form-wrapper {
            padding: 30px 22px;
          }
          .form-row {
            grid-template-columns: 1fr;
            gap: 0;
            margin-bottom: 0;
          }
          .direct-contact {
            flex-direction: column;
            gap: 15px;
          }
          .contact-direct {
            width: 100%;
            max-width: 300px;
            margin: 0 auto;
            justify-content: center;
          }
        }
        @media (max-width: 480px) {
          .contact {
            padding: 60px 10px;
          }
          .section-title {
            font-size: 2rem;
          }
          .contact-subtitle {
            font-size: 1rem;
          }
          .contact-form-wrapper {
            padding: 22px 18px;
            border-radius: 18px;
          }
          .form-group input, .form-group select, .form-group textarea {
            padding: 14px;
            font-size: 0.9rem;
          }
          .submit-btn {
            padding: 15px 22px;
            font-size: 0.95rem;
          }
          .status-message {
            padding: 14px;
            font-size: 0.85rem;
          }
        }
      `}</style>
      <section className="contact" id="contact">
        <div className="contact-container">
          <div className="contact-header">
            <h2 className="section-title">Get In Touch</h2>
            <p className="contact-subtitle">
              Fill out the form below and I'll get back to you within 24 hours!
            </p>
          </div>

          <div className="contact-form-wrapper">
            <form className="contact-form" onSubmit={handleSubmit} noValidate>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="name">Your Name *</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    placeholder="Please enter your name"
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="email">Your Email *</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    placeholder="Please enter your email"
                  />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="subject">Subject *</label>
                <select id="subject" name="subject" value={formData.subject} onChange={handleInputChange} required>
                  <option value="" disabled>
                    Select a subject
                  </option>
                  <option value="Project Inquiry">Project Inquiry</option>
                  <option value="Job Opportunity">Job Opportunity</option>
                  <option value="Collaboration">Collaboration</option>
                  <option value="General Question">General Question</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="message">Your Message *</label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  required
                  placeholder="Tell me about your project or how we can work together..."
                  rows="6"
                />
              </div>

              <button type="submit" className="submit-btn" disabled={isSubmitting}>
                {isSubmitting ? (
                  <span className="loading-spinner"></span>
                ) : (
                  <>
                    <span className="btn-icon">📨</span>
                    Send Message
                  </>
                )}
              </button>

              {submitStatus === "success" && (
                <div className="status-message success">
                  <span className="status-icon">✅</span>
                  Thank you! Your message has been sent successfully.
                </div>
              )}

              {submitStatus === "error" && (
                <div className="status-message error">
                  <span className="status-icon">❌</span>
                  Sorry, there was an error. Please fill all fields and try again.
                </div>
              )}
            </form>
          </div>
          <div className="alternative-contact">
            <p>Or reach me directly:</p>
            <div className="direct-contact">
              <a href="mailto:naniworkholic369@gmail.com" className="contact-direct">
                📧 naniworkholic369@gmail.com
              </a>
              <a href="https://www.linkedin.com/in/MoruNani/" target="_blank" rel="noreferrer" className="contact-direct">
                💼 LinkedIn Profile
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default Contact;
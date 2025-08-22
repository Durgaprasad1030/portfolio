import React, { useState, useRef } from 'react';
import emailjs from '@emailjs/browser';
import './App.css';
import { FiMenu, FiX, FiGithub, FiLinkedin, FiMail, FiPhone } from 'react-icons/fi';
import { FaHtml5, FaCss3Alt, FaJsSquare, FaReact, FaNodeJs, FaPython, FaGitAlt, FaJava, FaBootstrap, FaDatabase } from 'react-icons/fa';

// Main App Component
const App = () => {
  return (
    <div className="app">
      <Navbar />
      <main>
        <HeroSection />
        <AboutSection />
        <EducationSection />
        <SkillsSection />
        <ExperienceSection />
        <ProjectsSection />
        <ExtraActivitiesSection />
        <ContactSection />
      </main>
    </div>
  );
};

// Header / Navbar
const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const navLinks = ["Home", "About", "Skills", "Projects", "Contact"];

  return (
    <header className="navbar sticky-nav">
      <div className="container nav-container">
        <h1 className="nav-brand">Tadi Durga Prasad</h1>
        <nav className={`nav-menu ${isOpen ? 'open' : ''}`}>
          {navLinks.map(link => (
            <a key={link} href={`#${link.toLowerCase()}`} onClick={() => setIsOpen(false)}>
              {link}
            </a>
          ))}
        </nav>
        <div className="nav-toggle" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <FiX /> : <FiMenu />}
        </div>
      </div>
    </header>
  );
};

// Hero Section with AI animations
const HeroSection = () => {
  return (
    <section id="home" className="hero-section ai-bg">
      <div className="container hero-content">
        <h2 className="ai-glow">Hi, I'm Tadi Durga Prasad</h2>
        <h3 className="typing-animation">Full Stack Developer (MERN + Python)</h3>
        <p>Building efficient, scalable, and beautiful web applications from front-end to back-end.</p>
        <div className="hero-buttons">
          <a
            href="https://drive.google.com/uc?id=1aDDXGdqSm4X6yR2y2dtLzHlKHNPsFOXu&export=download"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary"
          >
            Download Resume
          </a>
          <a href="#contact" className="btn btn-secondary">
            Contact Me
          </a>
        </div>

        {/* Floating AI orb */}
        <div className="ai-orb"></div>
      </div>
    </section>
  );
};

// About Me Section
const AboutSection = () => {
  return (
    <section id="about" className="section bg-darker">
      <div className="container">
        <h2 className="section-title">About Me</h2>
        <div className="about-box">
          <p>
            To secure a challenging position as a Frontend or Full Stack Developer where I can apply my technical skills in HTML, CSS, JavaScript, React.js, Node.js, and Python, and contribute to building efficient, scalable web applications.
          </p>
        </div>
      </div>
    </section>
  );
};

// Education Section
const EducationSection = () => {
  const educationHistory = [
    { year: "2024", degree: "MCA", institution: "Vignan University (VFSTR) - Vadlamudi, Guntur" },
    { year: "2022", degree: "B.Sc. in Statistics", institution: "Vignan Degree and PG College" },
    { year: "2019", degree: "MPC", institution: "Career Junior College, Guntur" },
    { year: "2017", degree: "SSC", institution: "Venkateswara High School, Guntur" },
  ];

  return (
    <section id="education" className="section">
      <div className="container">
        <h2 className="section-title">My Education</h2>
        <div className="timeline">
          {educationHistory.map((item, index) => (
            <div key={index} className={`timeline-item ${index % 2 === 0 ? 'left' : 'right'}`}>
              <div className="timeline-dot"></div>
              <div className="timeline-content">
                <p className="timeline-year">{item.year}</p>
                <h3>{item.degree}</h3>
                <p>{item.institution}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Skills Section
const SkillsSection = () => {
  const skills = {
    Frontend: [
      { name: "HTML", icon: <FaHtml5 style={{ color: '#E34F26' }} /> },
      { name: "CSS", icon: <FaCss3Alt style={{ color: '#1572B6' }} /> },
      { name: "JavaScript", icon: <FaJsSquare style={{ color: '#F7DF1E' }} /> },
      { name: "React.js", icon: <FaReact style={{ color: '#61DAFB' }} /> },
      { name: "Bootstrap", icon: <FaBootstrap style={{ color: '#7952B3' }} /> },
    ],
    Backend: [
      { name: "Node.js", icon: <FaNodeJs style={{ color: '#339933' }} /> },
      { name: "Python", icon: <FaPython style={{ color: '#3776AB' }} /> },
      { name: "Java", icon: <FaJava style={{ color: '#f89820' }} /> },
    ],
    Database: [
      { name: "MySQL", icon: <FaDatabase style={{ color: '#4479A1' }} /> },
      { name: "Oracle", icon: <FaDatabase style={{ color: '#F80000' }} /> },
    ],
    "Version Control": [
      { name: "Git & GitHub", icon: <FaGitAlt style={{ color: '#F05032' }} /> },
    ],
  };

  return (
    <section id="skills" className="section bg-darker">
      <div className="container">
        <h2 className="section-title">Technical Skills</h2>
        <div className="skills-grid">
          {Object.entries(skills).map(([category, items]) => (
            <div key={category} className="skill-card">
              <h3>{category}</h3>
              <div className="skill-items">
                {items.map(skill => (
                  <div key={skill.name} className="skill-item">
                    <div className="skill-icon">{skill.icon}</div>
                    <span>{skill.name}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Experience Section
// Experience Section
const ExperienceSection = () => {
  const certifications = [
    {
      name: "Node.js Programming",
      link: "https://certificates.ccbp.in/intensive/node-js?id=CDUFWREYVV",
    },
    {
      name: "Responsive Web Design using Flexbox",
      link: "https://certificates.ccbp.in/intensive/flexbox?id=QKLEFBCDUC",
    },
    {
      name: "Python Programming Foundations",
      link: "https://certificates.ccbp.in/intensive/programming-foundations?id=QERKOWHLSM",
    },
    {
      name: "JavaScript Essentials",
      link: "https://certificates.ccbp.in/intensive/javascript-essentials?id=JFFEOEGLFS",
    },
    {
      name: "Introduction to Databases in MySQL",
      link: "https://certificates.ccbp.in/intensive/introduction-to-databases?id=XSNZGCTFUS",
    },
    {
      name: "Build Your Own Static Website",
      link: "https://certificates.ccbp.in/intensive/static-website?id=EFVPFDFTKC",
    },
    {
      name: "Build Your Own Dynamic Web Application",
      link: "https://certificates.ccbp.in/intensive/dynamic-web-application?id=SFKWDDCIHK",
    },
  ];

  return (
    <section id="experience" className="section">
      <div className="container">
        <h2 className="section-title">Experience</h2>
        <div className="experience-card">
          <div className="experience-header">
            <div>
              <h3>Full Stack Developer Trainee</h3>
              <p>Nxt Wave, India (Remote)</p>
            </div>
            <p className="experience-date">Jan 2025 – Present</p>
          </div>
          <div className="experience-body">
            <h4>Learning Highlights & Certifications:</h4>
            <div className="cert-grid">
              {certifications.map((cert, index) => (
                <div key={index} className="cert-item">
                  <span>✔</span>{" "}
                  <a
                    href={cert.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="cert-link"
                  >
                    {cert.name}
                  </a>
                </div>
              ))}
            </div>
            <p className="experience-summary">
              Built and deployed 70+ mini projects, gaining proficiency in
              creating user-friendly interfaces, handling APIs, managing
              database interactions, and building full-stack applications using
              the MERN stack.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};


// Projects Section
const ProjectsSection = () => {
  const mainProject = {
    title: "Detecting Alzheimer’s Disease Using Deep Learning",
    description: "Developed a specialized deep neural network to predict Alzheimer's Disease, addressing imbalanced dataset challenges. Applied synthetic data augmentation to improve model accuracy to 99%.",
    tech: ["Python", "CNN", "VSCode", "OpenCV", "scikit-learn"]
  };

  const miniProjects = [
    { name: "Destination Search", link: "#" }, { name: "Cash Withdrawal", link: "#" },
    { name: "Google Search Suggestions", link: "#" }, { name: "Simple Todos", link: "#" },
    { name: "Light/Dark Mode", link: "#" }, { name: "Click Counter", link: "#" },
  ];

  return (
    <section id="projects" className="section bg-darker">
      <div className="container">
        <h2 className="section-title">Projects</h2>

        <div className="project-card main-project">
          <h3>{mainProject.title}</h3>
          <p>{mainProject.description}</p>
          <div className="tech-tags">
            {mainProject.tech.map(t => <span key={t} className="tech-tag">{t}</span>)}
          </div>
        </div>

        <h3 className="sub-title">React.js Mini Projects</h3>
        <div className="projects-grid">
          {miniProjects.map(p => (
            <a href={p.link} target="_blank" rel="noopener noreferrer" key={p.name} className="project-card mini-project">
              <h4>{p.name}</h4>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

// Extra-Curricular Activities Section
const ExtraActivitiesSection = () => {
  const activities = [
    "Participated in various online coding contests to improve problem-solving skills.",
    "Volunteered as a peer mentor during Nxt Wave training sessions.",
    "Built multiple independent projects outside of formal coursework.",
    "Active member of university-level tech clubs and coding forums.",
    "Attended numerous tech webinars and development workshops.",
  ];

  return (
    <section id="activities" className="section">
      <div className="container">
        <h2 className="section-title">Extra-Curricular Activities</h2>
        <div className="activities-list">
          <ul>
            {activities.map((activity, index) => (
              <li key={index}>{activity}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

// Contact Section
// Contact Section (Fixed)
// Contact Section (Final Full Code)
const ContactSection = () => {
  const form = useRef();
  const [isSending, setIsSending] = useState(false);
  const [isSent, setIsSent] = useState(false);
  const [error, setError] = useState('');

  const SERVICE_ID = 'service_uxg7pab';   // ✅ Your EmailJS service ID
  const TEMPLATE_ID = 'template_pxxj6ai'; // ✅ Your EmailJS template ID
  const PUBLIC_KEY = 'awBkMxriV2LVATny1'; // ✅ Your EmailJS public key

  const sendEmail = (e) => {
    e.preventDefault();
    setIsSending(true);
    setIsSent(false);
    setError('');

    emailjs.sendForm(SERVICE_ID, TEMPLATE_ID, form.current, PUBLIC_KEY)
      .then((result) => {
        console.log("✅ Email sent:", result.text);
        setIsSent(true);
        e.target.reset();
      })
      .catch((err) => {
        console.error("❌ Email error:", err);
        setError('Failed to send message. Please try again.');
      })
      .finally(() => {
        setIsSending(false);
      });
  };

  return (
    <section id="contact" className="section bg-darker">
      <div className="container">
        <h2 className="section-title">Contact Me</h2>
        <div className="contact-container">
          <div className="contact-info">
            <h3>Get in Touch</h3>
            <a href="mailto:tadidurgaprasad01@gmail.com"><FiMail /> tadidurgaprasad01@gmail.com</a>
            <a href="tel:+919502624689"><FiPhone /> +91 950-262-4689</a>
            <a href="https://linkedin.com/in/durgaprasadtadi" target="_blank" rel="noopener noreferrer"><FiLinkedin /> LinkedIn Profile</a>
            <a href="https://github.com/Durgaprasad1030" target="_blank" rel="noopener noreferrer"><FiGithub /> GitHub Profile</a>
          </div>

          {/* ✅ Contact Form */}
          <div className="contact-form">
            <form ref={form} onSubmit={sendEmail}>
              <div className="form-group">
                <input type="text" name="from_name" placeholder="Your Name" required />
              </div>
              <div className="form-group">
                <input type="email" name="from_email" placeholder="Your Email" required />
              </div>
              <div className="form-group">
                <textarea name="message" placeholder="Your Message" rows="5" required></textarea>
              </div>
              <button type="submit" className="btn btn-primary" disabled={isSending}>
                {isSending ? 'Sending...' : 'Send Message'}
              </button>
              {isSent && <p className="success-text">✅ Message sent successfully!</p>}
              {error && <p className="error-text">❌ {error}</p>}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};



export default App;

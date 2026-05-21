import React, { useRef, useState, useEffect } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { resumeData } from '../data';
import './Hero.css';

const Hero = () => {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const cardRef = useRef(null);

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const mouseXSpring = useSpring(x, { stiffness: 300, damping: 30 });
  const mouseYSpring = useSpring(y, { stiffness: 300, damping: 30 });

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["15deg", "-15deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-15deg", "15deg"]);

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    x.set(mouseX / width - 0.5);
    y.set(mouseY / height - 0.5);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  useEffect(() => {
    const handleGlobalMouseMove = (e) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleGlobalMouseMove);
    return () => window.removeEventListener('mousemove', handleGlobalMouseMove);
  }, []);

  return (
  <section id="home" className="section hero">
    <motion.div
      className="mouse-glow"
      animate={{
        x: mousePos.x - 200,
        y: mousePos.y - 200,
      }}
      transition={{ type: "tween", ease: "backOut", duration: 0.5 }}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '400px',
        height: '400px',
        background: 'radial-gradient(circle, rgba(0, 229, 255, 0.1) 0%, transparent 60%)',
        borderRadius: '50%',
        pointerEvents: 'none',
        zIndex: 0,
      }}
    />
    <div className="hero-grid" style={{ zIndex: 1, position: 'relative' }}>
      <motion.div
        className="hero-left"
        initial={{ opacity: 0, x: -40 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="section-label">Full-Stack Engineer</div>

        <h1 className="hero-heading">
          I craft <span className="gradient-text">digital experiences</span> that
          leave a lasting impression.
        </h1>

        <p className="hero-description">{resumeData.summary}</p>

        <div className="hero-actions">
          <a href="#projects" className="btn btn-primary">
            View Projects
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M6 9l6 6 6-6"/>
            </svg>
          </a>
          <a href="#contact" className="btn btn-ghost">Get In Touch</a>
        </div>

        <div className="hero-socials">
          <a href={resumeData.contact.githubUrl} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
            <FaGithub size={20} />
          </a>
          <a href={resumeData.contact.linkedinUrl} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
            <FaLinkedin size={20} />
          </a>
        </div>
      </motion.div>

      <motion.div
        className="hero-right"
        initial={{ opacity: 0, scale: 0.8 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
        style={{ perspective: 1000 }}
      >
        <motion.div 
          ref={cardRef}
          className="hero-card glass"
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          style={{ 
            rotateX, 
            rotateY, 
            transformStyle: "preserve-3d" 
          }}
        >
          <div className="hero-card-header" style={{ transform: "translateZ(30px)" }}>
            <div className="hero-card-dots">
              <span /><span /><span />
            </div>
            <span className="hero-card-tab">portfolio.jsx</span>
          </div>
          <pre className="hero-card-code" style={{ transform: "translateZ(50px)" }}>
            <code>
{`const developer = {
  name: "${resumeData.name}",
  role: "${resumeData.title}",
  skills: ["React", "Node.js",
    "MongoDB", "Express"],
  passion: "Building things
    that matter",
  coffee: Infinity ☕
};`}
            </code>
          </pre>
        </motion.div>
      </motion.div>
    </div>

    {/* Stats bar */}
    <motion.div
      className="hero-stats"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, delay: 0.5 }}
    >
      <div className="stat">
        <span className="stat-number gradient-text">550+</span>
        <span className="stat-label">Problems Solved</span>
      </div>
      <div className="stat-divider" />
      <div className="stat">
        <span className="stat-number gradient-text">4+</span>
        <span className="stat-label">Major Projects</span>
      </div>
      <div className="stat-divider" />
      <div className="stat">
        <span className="stat-number gradient-text">MERN</span>
        <span className="stat-label">Stack Expert</span>
      </div>
      <div className="stat-divider" />
      <div className="stat">
        <span className="stat-number gradient-text">2+</span>
        <span className="stat-label">Years Coding</span>
      </div>
    </motion.div>
  </section>
  );
};

export default Hero;

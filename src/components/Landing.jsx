import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { resumeData } from '../data';
import './Landing.css';

const Landing = () => {
  const [entered, setEntered] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  React.useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePos({ 
        x: (e.clientX / window.innerWidth - 0.5) * 60, 
        y: (e.clientY / window.innerHeight - 0.5) * 60 
      });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const handleEnter = () => {
    setEntered(true);
    setTimeout(() => {
      document.getElementById('home')?.scrollIntoView({ behavior: 'smooth' });
    }, 800);
  };

  return (
    <AnimatePresence>
      {!entered && (
        <motion.section
          className="landing"
          exit={{ opacity: 0, scale: 1.1 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          {/* Floating particles */}
          <motion.div 
            className="landing-particles"
            animate={{ x: -mousePos.x, y: -mousePos.y }}
            transition={{ type: "spring", stiffness: 150, damping: 20 }}
          >
            {[...Array(30)].map((_, i) => (
              <div key={i} className="particle" style={{
                '--x': `${Math.random() * 100}%`,
                '--y': `${Math.random() * 100}%`,
                '--duration': `${8 + Math.random() * 12}s`,
                '--delay': `${Math.random() * 5}s`,
                '--size': `${2 + Math.random() * 3}px`,
              }} />
            ))}
          </motion.div>

          {/* Aurora rings */}
          <motion.div 
            className="landing-rings"
            animate={{ x: mousePos.x, y: mousePos.y }}
            transition={{ type: "spring", stiffness: 150, damping: 20 }}
          >
            <div className="ring ring-1" />
            <div className="ring ring-2" />
            <div className="ring ring-3" />
          </motion.div>

          <motion.div
            className="landing-content"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          >
            <motion.div
              className="landing-badge"
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.6, type: 'spring', stiffness: 200 }}
            >
              <span className="badge-dot" />
              Available for work
            </motion.div>

            <motion.h1
              className="landing-name"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
            >
              <span className="gradient-text">{resumeData.name}</span>
            </motion.h1>

            <motion.p
              className="landing-title"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.0 }}
            >
              {resumeData.title}
            </motion.p>

            <motion.p
              className="landing-tagline"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 1.3 }}
            >
              {resumeData.tagline}
            </motion.p>

            <motion.button
              className="btn btn-primary landing-cta"
              onClick={handleEnter}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.6 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
            >
              Explore My Work
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M7 17l9.2-9.2M17 17V7.8H7.8"/>
              </svg>
            </motion.button>
          </motion.div>

          {/* Scroll hint */}
          <motion.div
            className="scroll-hint"
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.4 }}
            transition={{ delay: 2.5, duration: 1 }}
          >
            <div className="scroll-line" />
          </motion.div>
        </motion.section>
      )}
    </AnimatePresence>
  );
};

export default Landing;

import React from 'react';
import { motion } from 'framer-motion';
import { resumeData } from '../data';
import './About.css';

const About = () => (
  <section id="about" className="section about">
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="section-label">About Me</div>
      <h2 className="section-heading">
        Passionate about turning ideas<br />into <span className="gradient-text">real products</span>.
      </h2>
    </motion.div>

    <div className="about-grid">
      <motion.div
        className="about-story glass"
        initial={{ opacity: 0, x: -30 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.8, delay: 0.1 }}
      >
        <h3 className="about-story-title">My Journey</h3>
        <p>{resumeData.summary}</p>
        <div className="about-highlights">
          <div className="highlight">
            <span className="highlight-icon">🎯</span>
            <div>
              <strong>Problem Solver</strong>
              <p>550+ algorithmic challenges conquered</p>
            </div>
          </div>
          <div className="highlight">
            <span className="highlight-icon">⚡</span>
            <div>
              <strong>Performance Focused</strong>
              <p>Optimized for speed and scalability</p>
            </div>
          </div>
          <div className="highlight">
            <span className="highlight-icon">🎨</span>
            <div>
              <strong>UI/UX Driven</strong>
              <p>Pixel-perfect, accessible interfaces</p>
            </div>
          </div>
        </div>
      </motion.div>

      <motion.div
        className="about-education"
        initial={{ opacity: 0, x: 30 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.8, delay: 0.2 }}
      >
        <h3 className="about-edu-title">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M22 10v6M2 10l10-5 10 5-10 5z"/>
            <path d="M6 12v5c3 3 9 3 12 0v-5"/>
          </svg>
          Education
        </h3>
        {resumeData.education.map((edu, i) => (
          <motion.div
            key={i}
            className="edu-card glass"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 * i }}
          >
            <div className="edu-header">
              <h4>{edu.institution}</h4>
              <span className="edu-year">{edu.duration}</span>
            </div>
            <p className="edu-degree">{edu.degree}</p>
            <span className="edu-score">{edu.score}</span>
          </motion.div>
        ))}
      </motion.div>
    </div>
  </section>
);

export default About;

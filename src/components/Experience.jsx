import React from 'react';
import { motion } from 'framer-motion';
import { resumeData } from '../data';
import './Experience.css';

const Experience = () => (
  <section id="experience" className="section">
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.8 }}
    >
      <div className="section-label">Experience</div>
      <h2 className="section-heading">
        Where I've <span className="gradient-text">made an impact</span>.
      </h2>
    </motion.div>

    <div className="exp-timeline">
      {resumeData.experience.map((exp, i) => (
        <motion.div
          key={i}
          className="exp-card glass"
          initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.7, delay: 0.1 * i }}
        >
          <div className="exp-accent" />
          <div className="exp-top">
            <div>
              <h3 className="exp-role">{exp.role}</h3>
              <p className="exp-company">{exp.company}</p>
            </div>
            <span className="exp-duration">{exp.duration}</span>
          </div>

          <div className="exp-tech">
            {exp.tech.split(', ').map((t, j) => (
              <span key={j} className="tech-chip">{t}</span>
            ))}
          </div>

          <ul className="exp-points">
            {exp.points.map((point, j) => (
              <motion.li
                key={j}
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.2 + 0.08 * j }}
              >
                {point}
              </motion.li>
            ))}
          </ul>
        </motion.div>
      ))}
    </div>
  </section>
);

export default Experience;

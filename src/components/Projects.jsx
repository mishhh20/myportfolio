import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { ExternalLink, FolderGit2 } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';
import { resumeData } from '../data';
import './Projects.css';

const Projects = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <section id="projects" className="section">
      <motion.h2 
        className="section-heading"
        initial={{ opacity: 0, y: -20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
      >
        Featured Projects
      </motion.h2>

      <div className="projects-grid" ref={ref}>
        {resumeData.projects.map((project, index) => (
          <motion.div 
            className="project-card glass"
            key={index}
            initial={{ opacity: 0, scale: 0.8, y: 50 }}
            animate={inView ? { opacity: 1, scale: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: index * 0.15, type: 'spring' }}
            whileHover={{ y: -15, scale: 1.02, boxShadow: "0 20px 40px rgba(0, 229, 255, 0.2)" }}
          >
            <div className="project-header">
              <motion.div 
                whileHover={{ rotate: 360, scale: 1.2 }}
                transition={{ duration: 0.5 }}
              >
                <FolderGit2 className="project-icon" size={32} />
              </motion.div>
              <div className="project-links">
                <motion.a whileHover={{ scale: 1.2, color: "var(--aurora-cyan)" }} href="#" className="project-link"><FaGithub size={20} /></motion.a>
                <motion.a whileHover={{ scale: 1.2, color: "var(--aurora-cyan)" }} href="#" className="project-link"><ExternalLink size={20} /></motion.a>
              </div>
            </div>
            
            <h3 className="project-title">{project.name}</h3>
            
            
            <p className="project-desc" style={{ color: "var(--text-muted)", marginBottom: "1rem", fontSize: "0.95rem" }}>
              {project.description}
            </p>
            
            <div className="project-content">
              <ul className="project-points">
                {project.points.map((point, i) => (
                  <li key={i}>{point}</li>
                ))}
              </ul>
            </div>
            
            <div className="project-tech">
              {project.tech.split(', ').map((tech, i) => (
                <span key={i} className="tech-tag">{tech}</span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Projects;

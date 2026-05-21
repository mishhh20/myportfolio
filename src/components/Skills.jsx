import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Code2, PenTool, BookOpen, Layers, Monitor, Award, Users } from 'lucide-react';
import { resumeData } from '../data';
import './Skills.css';

const Skills = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const skillCategories = [
    {
      title: "Languages",
      icon: <Code2 size={24} className="text-gradient" />,
      skills: resumeData.skills.languages
    },
    {
      title: "Frontend",
      icon: <Monitor size={24} className="text-gradient" />,
      skills: resumeData.skills.frontend
    },
    {
      title: "Backend",
      icon: <Layers size={24} className="text-gradient" />,
      skills: resumeData.skills.backend
    },
    {
      title: "Tools & Platforms",
      icon: <PenTool size={24} className="text-gradient" />,
      skills: resumeData.skills.tools
    },
    {
      title: "Relevant Coursework",
      icon: <BookOpen size={24} className="text-gradient" />,
      skills: resumeData.skills.coursework
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.5, rotate: -10 },
    visible: { opacity: 1, scale: 1, rotate: 0, transition: { type: "spring" } }
  };

  return (
    <section id="skills" className="section">
      <motion.h2 
        className="section-heading"
        initial={{ opacity: 0, y: -20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
      >
        Skills & Knowledge
      </motion.h2>

      <div className="skills-container" ref={ref}>
        {skillCategories.map((category, index) => (
          <motion.div 
            className="skill-category glass"
            key={index}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.5, delay: index * 0.2 }}
          >
            <div className="skill-header">
              <motion.div 
                whileHover={{ rotate: 180, scale: 1.2 }}
                transition={{ duration: 0.5 }}
              >
                {category.icon}
              </motion.div>
              <h3>{category.title}</h3>
            </div>
            
            <motion.div 
              className="skill-tags"
              variants={containerVariants}
              initial="hidden"
              animate={inView ? "visible" : "hidden"}
            >
              {category.skills.map((skill, i) => (
                <motion.span 
                  key={i} 
                  className="skill-tag"
                  variants={itemVariants}
                  whileHover={{ scale: 1.1, backgroundColor: "rgba(0, 229, 255, 0.2)" }}
                >
                  {skill}
                </motion.span>
              ))}
            </motion.div>
          </motion.div>
        ))}
      </div>
      
      {/* Achievements Section */}
      <motion.div 
        className="achievements-section"
        initial={{ opacity: 0, y: 50 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8, type: "spring" }}
      >
        <h3 className="sub-title flex-center gap-2" style={{ justifyContent: "center" }}>
          <Award className="text-gradient" size={32} /> Achievements
        </h3>
        <div className="achievements-grid">
          {resumeData.achievements.map((achievement, i) => (
            <motion.div 
              key={i}
              className="glass achievement-card"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: 0.3 + (i * 0.1), type: "spring" }}
              whileHover={{ scale: 1.05, y: -5, borderColor: "rgba(0, 229, 255, 0.3)" }}
            >
              <p>{achievement}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Leadership Section */}
      <motion.div 
        className="leadership-section"
        initial={{ opacity: 0, y: 50 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8, type: "spring", delay: 0.2 }}
        style={{ marginTop: "4rem", textAlign: "center" }}
      >
        <h3 className="sub-title flex-center gap-2" style={{ justifyContent: "center" }}>
          <Users className="text-gradient" size={32} /> Leadership & Activities
        </h3>
        <div className="leadership-grid">
          {resumeData.leadership.map((role, i) => (
            <motion.div 
              key={i}
              className="glass leadership-card"
              initial={{ opacity: 0, x: i % 2 === 0 ? -50 : 50 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.4 + (i * 0.1), type: "spring" }}
              whileHover={{ scale: 1.05, y: -5 }}
              style={{ textAlign: "left", marginBottom: "1.5rem" }}
            >
              <h4 style={{ color: "var(--aurora-cyan)", fontSize: "1.2rem", marginBottom: "0.5rem" }}>{role.role}</h4>
              <p style={{ color: "var(--text-muted)" }}>{role.description}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default Skills;

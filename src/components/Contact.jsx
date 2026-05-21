import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Mail, Phone, MapPin, Send } from 'lucide-react';
import { FaLinkedin } from 'react-icons/fa';
import { resumeData } from '../data';
import './Contact.css';

const Contact = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <section id="contact" className="section">
      <motion.h2 
        className="section-heading"
        initial={{ opacity: 0, y: -20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
      >
        Get In Touch
      </motion.h2>

      <div className="contact-container" ref={ref}>
        <motion.div 
          className="contact-info glass"
          initial={{ opacity: 0, x: -50, rotateY: -15 }}
          animate={inView ? { opacity: 1, x: 0, rotateY: 0 } : {}}
          transition={{ duration: 0.8, type: 'spring' }}
          whileHover={{ boxShadow: "0 10px 30px rgba(0, 229, 255, 0.15)" }}
        >
          <h3>Contact Information</h3>
          <p className="contact-desc">
            Feel free to reach out to me for any opportunities or collaborations. I am always open to discussing new projects and ideas.
          </p>

          <div className="contact-methods">
            <motion.a whileHover={{ scale: 1.05, x: 10 }} href={`mailto:${resumeData.contact.email}`} className="contact-method">
              <motion.div whileHover={{ rotate: 15 }} className="icon-box"><Mail size={20} /></motion.div>
              <div>
                <h4>Email</h4>
                <p>{resumeData.contact.email}</p>
              </div>
            </motion.a>
            
            <motion.a whileHover={{ scale: 1.05, x: 10 }} href={`tel:${resumeData.contact.phone.replace(/[^0-9+]/g, '')}`} className="contact-method">
              <motion.div whileHover={{ rotate: -15 }} className="icon-box"><Phone size={20} /></motion.div>
              <div>
                <h4>Phone</h4>
                <p>{resumeData.contact.phone}</p>
              </div>
            </motion.a>

            <motion.a whileHover={{ scale: 1.05, x: 10 }} href={resumeData.contact.linkedinUrl} target="_blank" rel="noopener noreferrer" className="contact-method">
              <motion.div whileHover={{ rotate: 15 }} className="icon-box"><FaLinkedin size={20} /></motion.div>
              <div>
                <h4>LinkedIn</h4>
                <p>Mishty Jain</p>
              </div>
            </motion.a>
          </div>
        </motion.div>

        <motion.form 
          className="contact-form glass"
          initial={{ opacity: 0, x: 50, rotateY: 15 }}
          animate={inView ? { opacity: 1, x: 0, rotateY: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2, type: 'spring' }}
          whileHover={{ boxShadow: "0 10px 30px rgba(0, 229, 255, 0.15)" }}
          action={`https://formsubmit.co/${resumeData.contact.email}`} 
          method="POST"
        >
          <input type="hidden" name="_subject" value="New Portfolio Contact Message!" />
          <input type="hidden" name="_captcha" value="false" />
          
          <div className="form-group">
            <label htmlFor="name">Your Name</label>
            <input type="text" id="name" name="name" placeholder="John Doe" required />
          </div>
          <div className="form-group">
            <label htmlFor="email">Your Email</label>
            <input type="email" id="email" name="email" placeholder="john@example.com" required />
          </div>
          <div className="form-group">
            <label htmlFor="message">Message</label>
            <textarea id="message" name="message" rows="5" placeholder="Your message here..." required></textarea>
          </div>
          <motion.button 
            type="submit" 
            className="btn btn-primary submit-btn flex-center gap-2"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Send Message <Send size={18} />
          </motion.button>
        </motion.form>
      </div>
    </section>
  );
};

export default Contact;

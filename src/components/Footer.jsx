import React from 'react';
import './Footer.css';
import { resumeData } from '../data';

const Footer = () => (
  <footer className="footer glass-card">
    <p>&copy; {new Date().getFullYear()} {resumeData.name}. All rights reserved.</p>
    <p className="footer-credit" style={{ fontSize: '0.8rem', marginTop: '0.5rem' }}>
      Designed &amp; Built with React &amp; Framer Motion
    </p>
  </footer>
);

export default Footer;

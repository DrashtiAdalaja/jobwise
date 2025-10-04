import React from 'react';
import './Footer.css';

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        <h3>JobWise</h3>
        <p> AI-Powered Resume Builder & Job Matcher</p>
        <div className="footer-links">
          <a href="/privacy">Privacy Policy</a>
          <a href="/terms">Terms & Conditions</a>
          <a href="/contact">Contact Us</a>
        </div>
        <p className="copyright">
          &copy; {new Date().getFullYear()} JobWise. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
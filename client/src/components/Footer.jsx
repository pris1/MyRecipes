import React from 'react';
import { Link } from 'react-router-dom'; // Import Link from react-router-dom

function Footer() {
  return (
    <div 
  style={{ backgroundColor: '#84253e' }} // Corrected here
  className="footer">
      <div className="footer-links">
        <Link to="/contact" className="footer-link">
          Contact
        </Link>
        <Link to="/about" className="footer-link">
          About Us
        </Link>
        <Link to="/terms-privacy" className="footer-link">
          Terms & Privacy
        </Link>
      </div>
      <p className="footer-credit">Designed and Developed by developerp</p>
    </div>
  );
}

export default Footer;

import React from 'react';
import { Link } from 'react-router-dom'; // Import Link from react-router-dom

import '../styles/Footer.css';

function Footer() {
  return (
    <div className="footer">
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
      {/* <p className="footer-credit">Designed and Developed by developerp</p>
      <p className="footer-copyright">
        © 2025 Your Company. All Rights Reserved.
      </p> */}
    </div>
  );
}

export default Footer;

import React from 'react';
import { Link } from 'react-router-dom';

export const Footer: React.FC = () => {
  return (
    <footer className="site-footer">
      <div className="max-width-container footer-container">
        <div className="footer-brand">
          <span className="footer-logo font-serif">Deb Culture & Co.</span>
          <p className="footer-copyright">© 2026 Deb Culture & Co. Global Visibility. Amplified Impact.</p>
        </div>
        <div className="footer-links">
          <a href="#" className="footer-link" title="Coming soon" onClick={(e) => e.preventDefault()}>Privacy Policy</a>
          <a href="#" className="footer-link" title="Coming soon" onClick={(e) => e.preventDefault()}>Terms of Service</a>
          <a href="#" className="footer-link" title="Coming soon" onClick={(e) => e.preventDefault()}>Press Kit</a>
          <Link to="/contact" className="footer-link">Global Offices</Link>
        </div>
      </div>
    </footer>
  );
};

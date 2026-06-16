import React, { useState, useEffect } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';

interface NavbarProps {
  onOpenConsultation: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenConsultation }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location]);

  return (
    <>
      <nav className={`nav-bar ${isScrolled ? 'scrolled' : ''}`} id="navbar">
        <div className="nav-container max-width-container">
          <Link to="/" className="nav-logo" id="nav-logo">Deb Culture & Co.</Link>
          
          <div className="nav-links" id="nav-links">
            <NavLink to="/about" className="nav-link label-caps" id="link-about">Heritage</NavLink>
            <NavLink to="/services" className="nav-link label-caps" id="link-services">Services</NavLink>
            <NavLink to="/impact" className="nav-link label-caps" id="link-impact">Impact</NavLink>
            <NavLink to="/process" className="nav-link label-caps" id="link-process">Process</NavLink>
            <NavLink to="/contact" className="nav-link label-caps" id="link-contact">Contact</NavLink>
          </div>

          <button
            className={`hamburger-btn ${isMobileMenuOpen ? 'active' : ''}`}
            id="hamburger-btn"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle navigation menu"
          >
            <span className="hamburger-line"></span>
            <span className="hamburger-line"></span>
            <span className="hamburger-line"></span>
          </button>

          <button
            className="btn btn-primary label-caps"
            id="btn-consultation-nav"
            onClick={onOpenConsultation}
          >
            Private Consultation
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <div className={`mobile-nav-overlay ${isMobileMenuOpen ? 'active' : ''}`} id="mobile-overlay">
        <NavLink to="/" className="mobile-nav-link">Home</NavLink>
        <NavLink to="/about" className="mobile-nav-link">Heritage</NavLink>
        <NavLink to="/services" className="mobile-nav-link">Services</NavLink>
        <NavLink to="/impact" className="mobile-nav-link">Impact</NavLink>
        <NavLink to="/process" className="mobile-nav-link">Process</NavLink>
        <NavLink to="/contact" className="mobile-nav-link">Contact</NavLink>
        <button
          className="btn btn-primary label-caps mobile-cta"
          onClick={() => {
            setIsMobileMenuOpen(false);
            onOpenConsultation();
          }}
        >
          Private Consultation
        </button>
      </div>
    </>
  );
};

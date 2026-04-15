import React from 'react';

const Navbar = ({ isScrolled, isMenuOpen, setIsMenuOpen, smoothScroll }) => {
  return (
    <nav 
      id="navbar" 
      className={isScrolled ? 'scrolled' : ''}
    >
      <div className="nav-inner">
        <div 
          className="nav-brand" 
          onClick={() => smoothScroll('home')}
        >
          Naren<span>veda</span>
        </div>

        <ul className={`nav-menu ${isMenuOpen ? 'open' : ''}`} id="navMenu">
          <li>
            <a href="#home" onClick={(e) => { e.preventDefault(); smoothScroll('home'); setIsMenuOpen(false); }}>
              Home
            </a>
          </li>
          <li>
            <a href="#about" onClick={(e) => { e.preventDefault(); smoothScroll('about'); setIsMenuOpen(false); }}>
              About
            </a>
          </li>
          <li>
            <a href="#portfolio" onClick={(e) => { e.preventDefault(); smoothScroll('portfolio'); setIsMenuOpen(false); }}>
              Portfolio
            </a>
          </li>
          <li>
            <a href="#services" onClick={(e) => { e.preventDefault(); smoothScroll('services'); setIsMenuOpen(false); }}>
              Services
            </a>
          </li>
          <li>
            <a href="#frames" onClick={(e) => { e.preventDefault(); smoothScroll('frames'); setIsMenuOpen(false); }}>
              Frames
            </a>
          </li>
          <li>
            <a href="#contact" onClick={(e) => { e.preventDefault(); smoothScroll('contact'); setIsMenuOpen(false); }}>
              Contact
            </a>
          </li>
        </ul>

        <div className="nav-actions">
          <button 
            className="nav-cta" 
            onClick={() => smoothScroll('contact')}
          >
            Enquiry
          </button>
          
          <button 
            className={`hamburger ${isMenuOpen ? 'active' : ''}`} 
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle Menu"
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

import React, { useState, useEffect, Component } from 'react';
import ParticleBackground from './components/ParticleBackground';
import CustomCursor from './components/CustomCursor';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Portfolio from './components/Portfolio';
import Services from './components/Services';
import Team from './components/Team';
import Frames from './components/Frames';
import About from './components/About';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';

// ---------------------------------------------------------------------------
// ROBUST ERROR BOUNDARY
// ---------------------------------------------------------------------------
class ComponentErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }
  static getDerivedStateFromError(error) { return { hasError: true, error }; }
  componentDidCatch(error, info) { console.error('[Narenveda] UI Error:', error, info); }
  render() {
    if (this.state.hasError) {
      return (
        <div style={{
          padding: '60px 20px', background: '#0a090b', color: '#E2B76E',
          textAlign: 'center', border: '1px dashed #333', borderRadius: 12, margin: 20
        }}>
          <h3 style={{ margin: 0 }}>Section Unavailable</h3>
          <p style={{ opacity: 0.5, fontSize: 13 }}>{this.state.error?.message || 'Component failed to load.'}</p>
        </div>
      );
    }
    return this.props.children;
  }
}

function HomePage() {
  const [activeFilter, setActiveFilter] = useState('all');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    let ticking = false;
    const heroBg = document.querySelector('.hero-bg');
    const handleScroll = () => {
      // VH FIX FOR MOBILE
      let vh = window.innerHeight * 0.01;
      document.documentElement.style.setProperty('--vh', `${vh}px`);

      if (!ticking) {

        window.requestAnimationFrame(() => {
          setIsScrolled(window.scrollY > 50);
          if (heroBg && window.scrollY < window.innerHeight) {
            heroBg.style.transform = `translateY(${window.scrollY * 0.4}px) translateZ(0)`;
          }
          ticking = false;
        });
        ticking = true;
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const smoothScroll = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
    setIsMenuOpen(false);
  };

  return (
    <div style={{ background: '#0a090b', minHeight: '100vh' }}>
      <ComponentErrorBoundary><ParticleBackground /></ComponentErrorBoundary>
      <ComponentErrorBoundary><CustomCursor /></ComponentErrorBoundary>
      
      <Navbar 
        isScrolled={isScrolled} 
        isMenuOpen={isMenuOpen} 
        setIsMenuOpen={setIsMenuOpen} 
        smoothScroll={smoothScroll} 
      />

      <main>
        <ComponentErrorBoundary>
          <Hero smoothScroll={smoothScroll} />
        </ComponentErrorBoundary>

        <ComponentErrorBoundary>
          <Portfolio activeFilter={activeFilter} setActiveFilter={setActiveFilter} />
        </ComponentErrorBoundary>

        <ComponentErrorBoundary><Services /></ComponentErrorBoundary>
        <ComponentErrorBoundary><Team /></ComponentErrorBoundary>
        <ComponentErrorBoundary><Frames /></ComponentErrorBoundary>
        <ComponentErrorBoundary><About /></ComponentErrorBoundary>
        <ComponentErrorBoundary><Testimonials /></ComponentErrorBoundary>
        <ComponentErrorBoundary><Contact /></ComponentErrorBoundary>
      </main>

      <Footer />
    </div>


  );
}

export default HomePage;

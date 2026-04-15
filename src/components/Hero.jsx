import React from 'react';
import { motion } from 'framer-motion';
import heroBg from '../assets/hero-bg.png';

const Hero = ({ smoothScroll }) => {
  const descriptionText = "Crafting timeless visual legacies through the lens of artistic precision and modern cinematic storytelling.";
  
  const sentence = {
    hidden: { opacity: 1 },
    visible: {
      opacity: 1,
      transition: {
        delay: 0.5,
        staggerChildren: 0.03,
      },
    },
  };

  const letter = {
    hidden: { opacity: 0, y: 5 },
    visible: {
      opacity: 1,
      y: 0,
    },
  };

  return (
    <section id="home" className="hero-cinematic">
      {/* FULL SCREEN BACKGROUND IMAGE */}
      <div className="hero-bg-cover">
        <img src={heroBg} alt="Cinematic Backdrop" className="hero-bg-img" />
        <div className="hero-cinematic-overlay-v2"></div>
      </div>
      
      {/* CONTENT LAYER */}
      <div className="hero-content container">
        <div className="hero-text-and-brand">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1 }}
          >
            <div className="hero-branding">
              <div className="hero-line"></div>
              <span className="hero-sub">PREMIUM CINEMATIC PHOTOGRAPHY</span>
            </div>
            
            <h1 className="hero-title-vetha">
               NAREN <span className="gold-text">VEDA</span>
            </h1>
            
            <motion.p 
              className="hero-description-modern"
              variants={sentence}
              initial="hidden"
              animate="visible"
            >
              {descriptionText.split("").map((char, index) => (
                <motion.span key={index} variants={letter}>
                  {char}
                </motion.span>
              ))}
            </motion.p>
            
            <motion.div 
              className="hero-button-group"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 3, duration: 0.8 }}
            >
              <button 
                className="btn-premium" 
                onClick={() => smoothScroll('portfolio')}
              >
                View Portfolio
              </button>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* SCROLL INDICATOR */}
      <motion.div 
        className="scroll-discover"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 3.5, duration: 1 }}
        onClick={() => smoothScroll('about')}
      >
        <div className="scroll-line-orange"></div>
        <span>EXPLORE</span>
      </motion.div>
    </section>
  );
};

export default Hero;

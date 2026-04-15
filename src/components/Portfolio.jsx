import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { galleryData } from '../data/galleryData';

const Portfolio = ({ activeFilter, setActiveFilter }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const filters = [
    { id: 'all', label: 'All' },
    { id: 'wedding', label: 'Wedding' },
    { id: 'portrait', label: 'Portrait' },
    { id: 'candid', label: 'Candid' }
  ];

  const filteredData = activeFilter === 'all' 
    ? galleryData 
    : galleryData.filter(item => item.cat === activeFilter);

  useEffect(() => {
    setCurrentIndex(0); // Reset index when filter changes
  }, [activeFilter]);

  useEffect(() => {
    if (filteredData.length <= 1) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % filteredData.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [filteredData]);

  return (
    <section className="portfolio" id="portfolio">
      <div className="container">
        <motion.div 
          className="portfolio-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false }}
          transition={{ duration: 0.7 }}
          style={{ textAlign: 'center' }}
        >
          <div className="section-label">Gallery</div>
          <h2 className="section-heading">Visual <em>Stories</em></h2>
        </motion.div>

        {/* CATEGORY FILTERS */}
        <div className="filter-bar">
          {filters.map((f) => (
            <button
              key={f.id}
              className={`filter-btn ${activeFilter === f.id ? 'active' : ''}`}
              onClick={() => setActiveFilter(f.id)}
            >
              {f.label}
            </button>
          ))}
        </div>
        
        <div className="portfolio-slideshow vetha-slideshow">
          <AnimatePresence mode="wait">
            <motion.div 
              key={`${activeFilter}-${currentIndex}`}
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.8 }}
              className="slideshow-image-container"
            >
              <img 
                src={filteredData[currentIndex]?.src} 
                alt="Portfolio" 
                className="slideshow-img"
              />
              <div className="gallery-caption-overlay">
                 <div className="section-label" style={{ fontSize: '10px' }}>{filteredData[currentIndex]?.cat}</div>
                 <h3>{filteredData[currentIndex]?.title}</h3>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

export default Portfolio;

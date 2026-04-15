import React, { useEffect, useState, useRef } from 'react';
import { motion, useMotionValue, useTransform, animate, useInView } from 'framer-motion';
import artistImage from '../assets/the_artist.jpg';

const Counter = ({ from, to, duration = 3 }) => {
  const count = useMotionValue(from);
  const [displayValue, setDisplayValue] = useState(from);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: false });

  useEffect(() => {
    if (isInView) {
      const controls = animate(count, to, { 
        duration: duration,
        ease: "easeOut",
        onUpdate: (latest) => setDisplayValue(Math.round(latest))
      });
      return controls.stop;
    }
  }, [isInView, to, count, duration]);

  return <span ref={ref}>{displayValue}</span>;
};

const About = () => {
  return (
    <section className="about-section" id="about">
      <div className="container">
        <div className="about-grid">
          <motion.div 
            className="about-image-wrap"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: false }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="about-image-inner">
              <img src={artistImage} alt="The Artist" className="about-image" />
              <div className="about-border-frame"></div>
            </div>
          </motion.div>
          
          <motion.div 
            className="about-text glass-card"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="section-label">The Story</div>
            <h2 className="section-heading">The Art of <em>Seeing</em></h2>
            <div className="about-body">
              <p>We don't just take pictures; we curate memories. With over a decade of experience in high-end wedding and portrait photography, our mission is to capture the raw, unscripted emotions that define your most important milestones.</p>
              <p>Our approach blends cinematic composition with a deep respect for traditional aesthetics, ensuring that every frame tells a story that resonates across generations.</p>
            </div>
            
            <div className="about-stats">
              <div className="stat-item">
                <div className="about-stat-num">
                  <Counter from={0} to={500} /><span>+</span>
                </div>
                <div className="about-stat-label">Weddings</div>
              </div>
              <div className="stat-item">
                <div className="about-stat-num">
                   <Counter from={0} to={12} /><span>+</span>
                </div>
                <div className="about-stat-label">Years Exp</div>
              </div>
              <div className="stat-item">
                <div className="about-stat-num">
                   <Counter from={0} to={15} />
                </div>
                <div className="about-stat-label">Awards</div>
              </div>
            </div>

            <div className="about-signature">
              narenveda
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;

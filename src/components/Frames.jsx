import React from 'react';
import { motion } from 'framer-motion';

const FrameCard = ({ src, title, price }) => (
  <motion.div
    className="frame-card"
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: false }}
    transition={{ duration: 0.7, ease: "easeOut" }}
  >
    <div className="frame-img-wrap">
      <img src={src} alt={title} />
      <div className="frame-badge">Premium</div>
    </div>
    <div className="frame-info">
      <h3 className="section-heading">{title}</h3>
      <p>Museum-quality archival prints with handcrafted teak wood framing.</p>
      <div className="frame-price">₹{price}<span>/set</span></div>
    </div>
  </motion.div>
);

const Frames = () => {
  return (
    <section className="frames-section" id="frames">
      <div className="container">
        <motion.div
          className="frames-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          <div className="section-label">Exclusives</div>
          <h2 className="section-heading">Signature <em>Frames</em></h2>
          <p className="section-sub">Preserve your memories in museum-quality frames designed to last a lifetime.</p>
        </motion.div>
        <div className="frames-grid">
          <FrameCard src="https://images.unsplash.com/photo-1582555172866-f73bb12a2ab3?q=80&w=800&auto=format&fit=crop" title="Oak Classic" price="4,999" />
          <FrameCard src="https://images.unsplash.com/photo-1513519245088-0e12902e5a38?q=80&w=800&auto=format&fit=crop" title="Bespoke Floating" price="6,499" />
          <FrameCard src="https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?q=80&w=800&auto=format&fit=crop" title="Heritage Gold" price="8,999" />
        </div>

      </div>
    </section>
  );
};

export default Frames;

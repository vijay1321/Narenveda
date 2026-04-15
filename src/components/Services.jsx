import React, { useState } from 'react';
import { motion } from 'framer-motion';

const ServiceCardLabel = ({ icon, title, desc, category, details, isFlipped, onToggle }) => {
  const handleEnquiry = (e) => {
    e.stopPropagation();
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div 
      className={`service-card-reveal ${isFlipped ? 'flipped' : ''}`}
      onClick={onToggle}
    >
      <div className="service-card-inner">
        {/* FRONT */}
        <div className="service-card-front">
          <div className="service-icon">{icon}</div>
          <h3 className="section-heading" style={{ fontSize: '24px' }}>{title}</h3>
          <p className="testimonial-quote" style={{ fontSize: '14px' }}>{desc}</p>
          <div className="section-label" style={{ marginTop: 'auto', fontSize: '9px' }}>Tap for details</div>
        </div>

        {/* BACK */}
        <div className="service-card-back">
          <h3 className="section-heading" style={{ color: '#000', fontSize: '24px' }}>{title}</h3>
          <p style={{ color: 'rgba(0,0,0,0.7)', fontSize: '15px' }}>{details}</p>
          <button 
            className="btn-premium" 
            style={{ marginTop: '30px', background: '#000', color: '#fff', fontSize: '10px', padding: '12px 25px' }}
            onClick={handleEnquiry}
          >
            Enquiry Now
          </button>
        </div>
      </div>
    </div>
  );
};

const Services = () => {
  const [flippedIndex, setFlippedIndex] = useState(null);

  const servicesList = [
    {
      icon: "🎞️", title: "Cinematography", category: "video",
      desc: "High-end wedding films that bring your memories to life.", 
      details: "Using state-of-the-art equipment and post-production techniques to create a cinematic masterpiece."
    },
    {
      icon: "💒", title: "Wedding Stories", category: "wedding",
      desc: "Comprehensive coverage of your special day with a cinematic touch.", 
      details: "Full-day coverage, cinematic highlight film, and professionally edited photo gallery."
    },
    {
      icon: "📷", title: "Pre-Wedding", category: "prewedding",
      desc: "Creative portrait sessions that tell your unique love story.", 
      details: "Personalized location shoots and artistic storytelling that highlights your journey."
    },
    {
      icon: "✨", title: "Candid Moments", category: "candid",
      desc: "Unobtrusive photography capturing raw, genuine emotions.", 
      details: "Specializing in behind-the-scenes moments where the real magic happens."
    }
  ];

  return (
    <section className="services-section" id="services">
      <div className="container">
        <motion.div 
          className="services-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false }}
          transition={{ duration: 0.8 }}
        >
          <div className="section-label">Our Expertise</div>
          <h2 className="section-heading">Cinematic <em>Services</em></h2>
        </motion.div>
        
        <div className="services-grid">
          {servicesList.map((service, idx) => (
            <ServiceCardLabel 
              key={idx}
              {...service}
              isFlipped={flippedIndex === idx}
              onToggle={() => setFlippedIndex(flippedIndex === idx ? null : idx)}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;

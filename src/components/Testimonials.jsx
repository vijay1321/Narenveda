import React, { useState } from 'react';
import { motion } from 'framer-motion';

const FeedbackCard = ({ name, message, rating }) => (
  <div className="testimonial-card">
    <div className="service-icon" style={{ fontSize: '18px', marginBottom: '15px' }}>
      {'★'.repeat(rating)}{'☆'.repeat(5 - rating)}
    </div>
    <p className="testimonial-quote">"{message}"</p>
    <div className="testimonial-author">{name}</div>
  </div>
);

const Testimonials = () => {
  const [feedbacks, setFeedbacks] = useState([
    { name: "Priya & Rahul", message: "Narenveda captured our wedding so beautifully. The cinematic highlight film is something we will cherish forever!", rating: 5 },
    { name: "Amit Sharma", message: "The pre-wedding shoot was so much fun. The team made us feel so comfortable and the results are stunning.", rating: 5 },
    { name: "Jessica James", message: "Professional, punctual, and highly creative. They have an eye for detail that is hard to find.", rating: 4 },
    { name: "Vikram & Sneha", message: "Amazing experience! The candid shots perfectly captured the mood of our engagement party.", rating: 5 },
    { name: "Robert Wilson", message: "Highly recommend for any corporate events or personal portfolios. Exceptional quality.", rating: 5 },
    { name: "Ananya Kapoor", message: "Their storytelling through video is next level. Truly movie-like quality!", rating: 4 }
  ]);

  const [formData, setFormData] = useState({ name: '', message: '', rating: 5 });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.name && formData.message) {
      setFeedbacks([formData, ...feedbacks]);
      setFormData({ name: '', message: '', rating: 5 });
    }
  };

  return (
    <section className="testimonials-section" id="feedback">
      <div className="container">
        <motion.div 
          className="section-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false }}
          transition={{ duration: 0.8 }}
          style={{ textAlign: 'center', marginBottom: '60px' }}
        >
          <div className="section-label">Client Stories</div>
          <h2 className="section-heading">Words of <em>Appreciation</em></h2>
        </motion.div>
      </div>

      <div className="marquee-container">
        <div className="marquee-content">
          {[...feedbacks, ...feedbacks].map((fb, idx) => (
            <FeedbackCard key={idx} {...fb} />
          ))}
        </div>
      </div>

      <div className="container">
        <div className="feedback-form-fixed glass-card">
          <h3 className="section-heading">Share Your Experience</h3>
          <form onSubmit={handleSubmit} className="vetha-contact-form">
            <div className="form-group">
              <label>Your Name</label>
              <input 
                type="text" 
                value={formData.name} 
                onChange={(e) => setFormData({...formData, name: e.target.value})} 
                required 
              />
            </div>
            <div className="form-group">
              <label>Your Message</label>
              <textarea 
                value={formData.message} 
                onChange={(e) => setFormData({...formData, message: e.target.value})} 
                required 
              ></textarea>
            </div>
            <div className="form-group">
              <label>Rating</label>
              <div style={{ display: 'flex', gap: '10px', marginTop: '10px' }}>
                {[1, 2, 3, 4, 5].map((num) => (
                  <button
                    key={num}
                    type="button"
                    className={`rating-btn ${formData.rating === num ? 'active' : ''}`}
                    onClick={() => setFormData({...formData, rating: num})}
                  >
                    {num} ★
                  </button>
                ))}
              </div>
            </div>
            <button type="submit" className="btn-premium" style={{ width: '100%', marginTop: '30px' }}>Submit Feedback</button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;

import React from 'react';
import { motion } from 'framer-motion';

const VethaTeamMember = ({ name, role, desc, image }) => (
  <motion.div 
    className="team-card glass-card"
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: false }}
    transition={{ duration: 0.8 }}
  >
    <div className="team-img-wrap">
      <img src={image} alt={name} />
    </div>
    <div className="team-info">
      <div className="section-label">{role}</div>
      <h3 className="section-heading">{name}</h3>
      <p className="testimonial-quote">{desc}</p>
    </div>
  </motion.div>
);

const Team = () => {
  return (
    <section className="team-section" id="team">
      <div className="container">
        <motion.div 
          className="section-header"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: false }}
          transition={{ duration: 0.8 }}
          style={{ textAlign: 'center', marginBottom: '80px' }}
        >
          <div className="section-label">The Visionaries</div>
          <h2 className="section-heading">Our <em>Creative Team</em></h2>
        </motion.div>

        <div className="team-grid">
          <VethaTeamMember 
            name="Arun Kumar" 
            role="Lead Photographer" 
            desc="Ex-fashion photographer with 10+ years of experience in capturing high-end weddings."
            image="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=600&auto=format&fit=crop"
          />
          <VethaTeamMember 
            name="Sneha Veda" 
            role="Creative Director" 
            desc="Specializes in candid storytelling and post-production magic that defines our style."
            image="https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=600&auto=format&fit=crop"
          />
          <VethaTeamMember 
            name="Rohan Das" 
            role="Video Specialist" 
            desc="Master of cinematic transitions and sound design, creating films that feel like movies."
            image="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=600&auto=format&fit=crop"
          />
        </div>

      </div>
    </section>
  );
};

export default Team;

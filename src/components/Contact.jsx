import React, { useState } from 'react';
import { motion } from 'framer-motion';

const Contact = () => {
  const [result, setResult] = useState("");

  const onSubmit = async (event) => {
    event.preventDefault();
    setResult("Sending....");
    const formData = new FormData(event.target);
    formData.append("access_key", "6160d19b-46d8-444d-89b6-29f6af3b07d0");

    const res = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData
    }).then((res) => res.json());

    if (res.success) {
      setResult("Message sent!");
      event.target.reset();
      setTimeout(() => setResult(''), 5000);
    } else {
      setResult("Error occurred");
    }
  };

  return (
    <section className="contact-section" id="contact">
      <div className="container">
        <div className="contact-side-by-side">
          <motion.div 
            className="contact-info-panel"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false }}
            transition={{ duration: 0.8 }}
          >
            <div className="section-label">Connect</div>
            <h2 className="section-heading">Let's Create <em>Magic</em></h2>
            <p className="testimonial-quote" style={{ maxWidth: '400px', marginBottom: '40px' }}>Ready to book your session or have questions? Drop us a message and let's start planning your story.</p>
            
            <div className="contact-details-minimal">
              <div className="contact-item-minimal" style={{ marginBottom: '25px' }}>
                <div className="section-label" style={{ fontSize: '9px', marginBottom: '5px' }}>Email</div>
                <div className="contact-text-min">hello@narenveda.com</div>
              </div>
              <div className="contact-item-minimal" style={{ marginBottom: '25px' }}>
                <div className="section-label" style={{ fontSize: '9px', marginBottom: '5px' }}>Call</div>
                <div className="contact-text-min">+91 98765 43210</div>
              </div>
              <div className="contact-item-minimal">
                <div className="section-label" style={{ fontSize: '9px', marginBottom: '5px' }}>Base</div>
                <div className="contact-text-min">Chennai, Tamil Nadu</div>
              </div>
            </div>
          </motion.div>

          <motion.div 
            className="contact-form-panel glass-card"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <form className="vetha-contact-form" onSubmit={onSubmit}>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '30px' }}>
                <div className="form-group">
                  <label className="section-label" style={{ fontSize: '9px' }}>Full Name</label>
                  <input type="text" name="name" placeholder="John Doe" required />
                </div>
                <div className="form-group">
                  <label className="section-label" style={{ fontSize: '9px' }}>Email Address</label>
                  <input type="email" name="email" placeholder="john@example.com" required />
                </div>
              </div>
              <div className="form-group" style={{ marginTop: '10px' }}>
                <label className="section-label" style={{ fontSize: '9px' }}>Subject</label>
                <input type="text" name="subject" placeholder="Wedding/Portrait Enquiry" required />
              </div>
              <div className="form-group" style={{ marginTop: '10px' }}>
                <label className="section-label" style={{ fontSize: '9px' }}>Message</label>
                <textarea name="message" placeholder="Tell us your vision..." required></textarea>
              </div>
              <button type="submit" className="btn-premium">
                {result ? result : "SEND MESSAGE"}
              </button>

            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
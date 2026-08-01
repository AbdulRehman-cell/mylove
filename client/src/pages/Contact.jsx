import { useState } from 'react';
import axios from 'axios';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      // Simulation of a contact form submission
      await new Promise((resolve) => setTimeout(resolve, 1000));
      setStatus('success');
      setFormData({ name: '', email: '', message: '' });
    } catch (err) {
      setStatus('error');
    }
  };

  return (
    <div className="contact-page">
      <section className="hero">
        <img className="hero-bg" src="https://picsum.photos/seed/contact1/1600/900" alt="Warm candlelit consultation" />
        <div className="container">
          <span className="eyebrow">Get In Touch</span>
          <h1>Let’s find your <span className="gradient-text">meaningful</span> connection.</h1>
          <p className="hero-subtitle">Have questions about our matchmaking process or need support? Our team is here to listen.</p>
        </div>
      </section>

      <section className="section container">
        <div className="grid-2">
          <div className="card">
            <h3>Send a Message</h3>
            {status === 'success' ? (
              <div className="badge">Thank you! We have received your message.</div>
            ) : (
              <form onSubmit={handleSubmit}>
                <div style={{ marginBottom: '1rem' }}>
                  <label>Name</label>
                  <input 
                    type="text" 
                    value={formData.name} 
                    onChange={(e) => setFormData({...formData, name: e.target.value})} 
                    required 
                  />
                </div>
                <div style={{ marginBottom: '1rem' }}>
                  <label>Email</label>
                  <input 
                    type="email" 
                    value={formData.email} 
                    onChange={(e) => setFormData({...formData, email: e.target.value})} 
                    required 
                  />
                </div>
                <div style={{ marginBottom: '1rem' }}>
                  <label>How can we help?</label>
                  <textarea 
                    value={formData.message} 
                    onChange={(e) => setFormData({...formData, message: e.target.value})} 
                    rows="4"
                    required
                  />
                </div>
                <button type="submit" className="btn btn-primary">Send Inquiry</button>
              </form>
            )}
          </div>

          <div className="card">
            <h3>Direct Contact</h3>
            <p>We believe in human-led matching. Reach out to our dedicated support concierges anytime between 9am - 6pm EST.</p>
            <div className="stats">
              <div className="stat-item">
                <span className="stat-label">Email Support</span>
                <span className="stat-value">hello@mylove.app</span>
              </div>
              <div className="stat-item">
                <span className="stat-label">Headquarters</span>
                <span className="stat-value">242 Love Lane, Brooklyn, NY</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section container">
        <div className="section-head">
          <h2>Frequently Asked</h2>
          <p>Quick answers for the most curious hearts.</p>
        </div>
        <div className="grid-3">
          <div className="feature-card">
            <span className="feature-icon">♥</span>
            <h4>Is this free?</h4>
            <p>We offer a tiered membership to ensure quality and commitment from all our members.</p>
          </div>
          <div className="feature-card">
            <span className="feature-icon">🛡</span>
            <h4>Is my data private?</h4>
            <p>Your privacy is our utmost priority. We never share your data without explicit consent.</p>
          </div>
          <div className="feature-card">
            <span className="feature-icon">✉</span>
            <h4>How do matches work?</h4>
            <p>Our algorithm balances your stated values with curated human feedback to find compatible dates.</p>
          </div>
        </div>
      </section>

      <section className="section container">
        <div className="card" style={{ textAlign: 'center', padding: '4rem' }}>
          <h2>Ready to write your story?</h2>
          <p>The first step toward a lasting relationship is just a message away.</p>
          <div className="hero-actions">
            <button className="btn btn-primary">Download App</button>
            <button className="btn btn-secondary">Learn More</button>
          </div>
        </div>
      </section>
    </div>
  );
}
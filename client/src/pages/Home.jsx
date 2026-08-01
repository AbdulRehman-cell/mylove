import { useState, useEffect } from 'react';
import axios from 'axios';

const Home = () => {
  const [items, setItems] = useState([]);
  const [formData, setFormData] = useState({ title: '', description: '' });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchItems();
  }, []);

  const fetchItems = async () => {
    try {
      const res = await axios.get('/api/items');
      setItems(res.data);
    } catch (err) {
      console.error('Failed to load stories');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.title || !formData.description) return;
    try {
      await axios.post('/api/items', formData);
      setFormData({ title: '', description: '' });
      fetchItems();
    } catch (err) {
      alert('Error sharing your story.');
    }
  };

  return (
    <div className="home-page">
      <section className="hero">
        <img className="hero-bg" src="https://picsum.photos/seed/hero1/1600/900" alt="Couple dining" />
        <div className="container">
          <span className="eyebrow">Designed to be deleted</span>
          <h1>Find a partner who truly <span className="gradient-text">understands</span> you.</h1>
          <p className="hero-subtitle">Stop swiping aimlessly. Join the community where meaningful connections are built through thoughtful conversation and shared experiences.</p>
          <div className="hero-actions">
            <a className="btn btn-primary" href="/signup">Get Started</a>
            <a className="btn btn-secondary" href="/about">Our Philosophy</a>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">The Experience</span>
            <h2>More than just a profile</h2>
          </div>
          <div className="grid-3">
            <div className="feature-card">
              <div className="feature-icon">✨</div>
              <h3>Authentic Prompts</h3>
              <p>Answer unique questions that reveal your personality, not just your photos.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">💬</div>
              <h3>Meaningful Chat</h3>
              <p>Break the ice with contextual conversation starters tailored to your interests.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🌹</div>
              <h3>Intentional Matches</h3>
              <p>Our algorithm prioritizes values and goals, ensuring your time is well spent.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <h2>How it works</h2>
          </div>
          <div className="grid-3">
            <div className="step">
              <div className="step-num">01</div>
              <h3>Complete your story</h3>
              <p>Showcase who you are through rich media and thoughtful prompts.</p>
            </div>
            <div className="step">
              <div className="step-num">02</div>
              <h3>Find potential</h3>
              <p>Browse through curated matches based on personality depth.</p>
            </div>
            <div className="step">
              <div className="step-num">03</div>
              <h3>Build connection</h3>
              <p>Start a conversation and let the chemistry happen naturally.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <h2>Success Stories</h2>
          </div>
          <div className="grid-2">
            <div className="testimonial-card">
              <img src="https://i.pravatar.cc/300?img=12" alt="Success Story" />
              <p>"I found someone who loves autumn walks as much as I do. We've been inseparable for six months."</p>
              <div className="stat-label">Sarah & Mark</div>
            </div>
            <div className="testimonial-card">
              <img src="https://i.pravatar.cc/300?img=33" alt="Success Story" />
              <p>"The prompts made it so easy to start a real conversation. It felt like talking to an old friend."</p>
              <div className="stat-label">Elena & David</div>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <h2>Share Your Success</h2>
          </div>
          <form onSubmit={handleSubmit} className="card">
            <input 
              placeholder="Your Names" 
              value={formData.title} 
              onChange={e => setFormData({...formData, title: e.target.value})} 
            />
            <textarea 
              placeholder="Tell us your story..." 
              value={formData.description} 
              onChange={e => setFormData({...formData, description: e.target.value})} 
            />
            <button className="btn btn-primary" type="submit">Submit Story</button>
          </form>

          <div className="grid-3" style={{marginTop: '40px'}}>
            {loading ? <p>Loading memories...</p> : items.map(item => (
              <div key={item._id} className="card">
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <h2>Ready to find your match?</h2>
            <a className="btn btn-primary" href="/signup">Join MyLove Today</a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
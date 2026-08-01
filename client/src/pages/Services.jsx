import { useState } from 'react';

const Services = () => {
  const [activeTab, setActiveTab] = useState('matchmaking');

  const features = [
    {
      title: "Intentional Discovery",
      desc: "Our algorithm prioritizes shared values and lifestyle compatibility over mere aesthetics, ensuring every connection starts with depth.",
      icon: "♡"
    },
    {
      title: "Curated Prompts",
      desc: "Break the ice with our archival-style conversation prompts designed to reveal the genuine stories behind every individual.",
      icon: "✎"
    },
    {
      title: "Privacy First",
      desc: "An intimate, safe environment where your personal details remain shielded until you choose to reveal them.",
      icon: "🔒"
    },
    {
      title: "Guided Interaction",
      desc: "We provide gentle nudges to transition from digital dialogue to meaningful real-world dates.",
      icon: "☕"
    }
  ];

  return (
    <div className="services-page">
      <section className="hero">
        <img className="hero-bg" src="https://picsum.photos/seed/services1/1600/600" alt="Serene atmosphere" />
        <div className="container">
          <h1>Engineered for <span className="gradient-text">meaningful</span> connections.</h1>
          <p className="hero-subtitle">Our suite of tools is designed to help you navigate the journey from the first hello to a lasting partnership.</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Our Methodology</span>
            <h2>Features built for clarity.</h2>
          </div>
          <div className="grid-4">
            {features.map((f, i) => (
              <div key={i} className="feature-card">
                <div className="feature-icon">{f.icon}</div>
                <h3>{f.title}</h3>
                <p>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ background: 'var(--surface)' }}>
        <div className="container">
          <div className="grid-2">
            <div>
              <span className="eyebrow">The Experience</span>
              <h2>How we foster intimacy</h2>
              <p>We believe that dating shouldn't feel like a transaction. By removing the endless scroll and focusing on intentional dialogue, we help you find someone who truly complements your narrative.</p>
              <div style={{ marginTop: '2rem' }}>
                <button className={`btn ${activeTab === 'matchmaking' ? 'btn-primary' : 'btn-ghost'}`} onClick={() => setActiveTab('matchmaking')}>Smart Matching</button>
                <button className={`btn ${activeTab === 'chat' ? 'btn-primary' : 'btn-ghost'}`} onClick={() => setActiveTab('chat')}>Conversational Tools</button>
              </div>
            </div>
            <div className="card">
              {activeTab === 'matchmaking' ? (
                <>
                  <h3>Advanced Compatibility</h3>
                  <p>Our matching engine looks at over 40 variables, from communication styles to life goals, presenting you with a daily digest of individuals who share your vision.</p>
                </>
              ) : (
                <>
                  <h3>Thoughtful Conversations</h3>
                  <p>Our chat interface encourages depth by surfacing shared interests and unique conversation starters, helping you move past the "how's your day" trap.</p>
                </>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Milestones</span>
            <h2>Your path to connection</h2>
          </div>
          <div className="grid-3">
            <div className="step">
              <div className="step-num">01</div>
              <h3>Refined Profile</h3>
              <p>Craft a narrative that captures your personality, using our guided prompt library.</p>
            </div>
            <div className="step">
              <div className="step-num">02</div>
              <h3>Intelligent Filter</h3>
              <p>Set your values and preferences to ensure you are only engaging with compatible matches.</p>
            </div>
            <div className="step">
              <div className="step-num">03</div>
              <h3>Real-World Meet</h3>
              <p>Leverage our "date suggestions" to take your digital connection into the physical world.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;
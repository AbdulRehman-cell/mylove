import { useState } from 'react';

export default function About() {
  return (
    <div className="about-page">
      <section className="hero">
        <img 
          className="hero-bg" 
          src="https://picsum.photos/seed/about-hero/1600/900" 
          alt="A couple laughing during a serene autumn walk" 
        />
        <div className="container">
          <span className="eyebrow">Our Mission</span>
          <h1>Designed to be <span className="gradient-text">deleted</span>.</h1>
          <p className="hero-subtitle">
            We believe that the best dating apps are the ones you eventually don't need anymore.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <h2>The Story Behind mylove</h2>
            <p>
              In a world of infinite swipes and fleeting connections, we set out to build a space 
              that prioritizes depth over discovery. MyLove was founded on the belief that your 
              next partner shouldn't be found in a database of pictures, but through a meaningful 
              exchange of values, history, and genuine chemistry.
            </p>
          </div>

          <div className="grid-3">
            <div className="card">
              <h3>Intention</h3>
              <p>We filter for users who are looking for serious relationships, moving past the culture of casual gaming.</p>
            </div>
            <div className="card">
              <h3>Authenticity</h3>
              <p>Our profile system requires thoughtful prompts rather than just photos, showing the real person behind the screen.</p>
            </div>
            <div className="card">
              <h3>Safety</h3>
              <p>A community-first approach ensures that every user feels protected, respected, and heard during their journey.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section" style={{ backgroundColor: 'var(--surface)' }}>
        <div className="container">
          <div className="grid-2">
            <div className="content-block">
              <h2>A Human Approach to Algorithms</h2>
              <p>
                We don't believe in "hot or not." Our algorithm understands the nuance of your personality. 
                By focusing on shared interests and values, we create introductions that feel like 
                natural beginnings. You're not just getting a match; you're getting a lead on someone 
                who truly resonates with your rhythm.
              </p>
              <div className="hero-actions" style={{ marginTop: '2rem' }}>
                <a href="/services" className="btn btn-primary">Discover Features</a>
              </div>
            </div>
            <img 
              src="https://picsum.photos/seed/about-coffee/800/600" 
              alt="Hands holding coffee mugs" 
              className="rounded-xl"
              style={{ width: '100%', height: '400px', objectFit: 'cover' }}
            />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <h2>Our Values in Action</h2>
          </div>
          <div className="grid-4">
            <div className="step">
              <div className="step-num">01</div>
              <h3>Curated Profiles</h3>
              <p>No generic bios. We prompt you to share what makes you, you.</p>
            </div>
            <div className="step">
              <div className="step-num">02</div>
              <h3>Slow Dating</h3>
              <p>Conversations happen naturally, without the pressure of a quick match.</p>
            </div>
            <div className="step">
              <div className="step-num">03</div>
              <h3>Real Vetting</h3>
              <p>Our team works around the clock to ensure high-quality, verified members.</p>
            </div>
            <div className="step">
              <div className="step-num">04</div>
              <h3>Success Focus</h3>
              <p>Every feature is built to help you find your person, not maximize screen time.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
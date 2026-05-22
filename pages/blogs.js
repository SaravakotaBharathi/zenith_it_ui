import React from 'react';
import SEOHead from '../components/seo/SEOHead';
import Header from '../components/header/header';
import CollaboratedCompanies from '../components/collaborated-companies/collaborated-companies';

export default function BlogsPage() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Blog",
    "name": "Zenith IT Tech Blog",
    "description": "Read the latest tech news, career tips, and tutorials from Zenith IT Solutions."
  };

  return (
    <>
      <SEOHead 
        title="Tech Blog & Career Tips" 
        description="Stay updated with the latest in tech, AI trends, coding tutorials, and career advice from our industry experts." 
        schema={schema}
      />
      <Header />
      <main className="main-container">
        <section className="hero-section" style={{ padding: '3rem 0' }}>
          <h1 className="hero-heading" style={{ fontSize: '3rem' }}>Our Tech Blog</h1>
          <p className="hero-subheading">Insights, tutorials, and industry news.</p>
        </section>
        
        <section className="blogs-list" style={{ marginBottom: '4rem' }}>
          <div className="grid-container">
            <div className="glass-card glass-card-3d" style={{ padding: '1.5rem' }}>
              <div style={{ fontSize: '0.8rem', color: 'var(--secondary-color)', marginBottom: '0.5rem' }}>Tech Trends • May 24, 2026</div>
              <h3 style={{ marginBottom: '1rem', fontSize: '1.2rem' }}>The Future of AI in Web Development</h3>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '1.5rem' }}>Discover how artificial intelligence is transforming how we build, test, and deploy modern web applications.</p>
              <button className="btn-secondary" style={{ width: '100%', marginLeft: '0' }}>Read Article</button>
            </div>

            <div className="glass-card glass-card-3d" style={{ padding: '1.5rem' }}>
              <div style={{ fontSize: '0.8rem', color: 'var(--secondary-color)', marginBottom: '0.5rem' }}>Career Advice • May 20, 2026</div>
              <h3 style={{ marginBottom: '1rem', fontSize: '1.2rem' }}>How to Land Your First Tech Internship</h3>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '1.5rem' }}>Actionable tips for students and bootcamp grads looking to break into the industry and secure their first tech role.</p>
              <button className="btn-secondary" style={{ width: '100%', marginLeft: '0' }}>Read Article</button>
            </div>

            <div className="glass-card glass-card-3d" style={{ padding: '1.5rem' }}>
              <div style={{ fontSize: '0.8rem', color: 'var(--secondary-color)', marginBottom: '0.5rem' }}>Freelancing • May 15, 2026</div>
              <h3 style={{ marginBottom: '1rem', fontSize: '1.2rem' }}>Pricing Strategies for Freelance Devs</h3>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '1.5rem' }}>Hourly vs. Value-based pricing: A comprehensive guide to figuring out how much you should charge for your services.</p>
              <button className="btn-secondary" style={{ width: '100%', marginLeft: '0' }}>Read Article</button>
            </div>
          </div>
        </section>
        
        <CollaboratedCompanies title="Read By Teams At" />
      </main>
    </>
  );
}

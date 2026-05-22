import React from 'react';
import SEOHead from '../components/seo/SEOHead';
import Header from '../components/header/header';
import CollaboratedCompanies from '../components/collaborated-companies/collaborated-companies';

export default function PortfolioPage() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "name": "Our Portfolio & Case Studies",
    "description": "Explore the successful projects delivered by Zenith IT Solutions for clients worldwide."
  };

  return (
    <>
      <SEOHead 
        title="Our Portfolio & Projects Showcase" 
        description="View our recent projects across E-commerce, Real Estate, Healthcare, and SaaS platforms." 
        schema={schema}
      />
      <Header />
      <main className="main-container">
        <section className="hero-section" style={{ padding: '3rem 0' }}>
          <h1 className="hero-heading" style={{ fontSize: '3rem' }}>Our Success Stories</h1>
          <p className="hero-subheading">Discover how we help businesses grow with custom digital solutions.</p>
        </section>
        
        <section className="portfolio-list" style={{ marginBottom: '4rem' }}>
          <div className="grid-container">
            <div className="glass-card glass-card-lift" style={{ padding: '0', overflow: 'hidden' }}>
              <div style={{ height: '200px', background: 'linear-gradient(45deg, #1e293b, #3b82f6)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <h3 style={{ color: '#fff' }}>E-Commerce Platform</h3>
              </div>
              <div style={{ padding: '1.5rem' }}>
                <h3 style={{ marginBottom: '0.5rem' }}>Global Retail App</h3>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '1rem' }}>A fully scalable Next.js and Node.js e-commerce platform processing 10k+ daily orders.</p>
                <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                  <span style={{ padding: '0.2rem 0.6rem', background: 'rgba(255,255,255,0.1)', borderRadius: '4px', fontSize: '0.8rem' }}>Next.js</span>
                  <span style={{ padding: '0.2rem 0.6rem', background: 'rgba(255,255,255,0.1)', borderRadius: '4px', fontSize: '0.8rem' }}>Node.js</span>
                  <span style={{ padding: '0.2rem 0.6rem', background: 'rgba(255,255,255,0.1)', borderRadius: '4px', fontSize: '0.8rem' }}>AWS</span>
                </div>
              </div>
            </div>

            <div className="glass-card glass-card-lift" style={{ padding: '0', overflow: 'hidden' }}>
              <div style={{ height: '200px', background: 'linear-gradient(45deg, #1e293b, #8b5cf6)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <h3 style={{ color: '#fff' }}>Real Estate CRM</h3>
              </div>
              <div style={{ padding: '1.5rem' }}>
                <h3 style={{ marginBottom: '0.5rem' }}>PropertyConnect</h3>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '1rem' }}>Custom CRM enabling real estate agents to manage leads, properties, and sales pipelines.</p>
                <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                  <span style={{ padding: '0.2rem 0.6rem', background: 'rgba(255,255,255,0.1)', borderRadius: '4px', fontSize: '0.8rem' }}>React</span>
                  <span style={{ padding: '0.2rem 0.6rem', background: 'rgba(255,255,255,0.1)', borderRadius: '4px', fontSize: '0.8rem' }}>PostgreSQL</span>
                </div>
              </div>
            </div>

            <div className="glass-card glass-card-lift" style={{ padding: '0', overflow: 'hidden' }}>
              <div style={{ height: '200px', background: 'linear-gradient(45deg, #1e293b, #10b981)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <h3 style={{ color: '#fff' }}>AI Healthcare Chatbot</h3>
              </div>
              <div style={{ padding: '1.5rem' }}>
                <h3 style={{ marginBottom: '0.5rem' }}>MedAssist AI</h3>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '1rem' }}>An AI-powered chatbot that handles initial patient triaging and appointment booking.</p>
                <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                  <span style={{ padding: '0.2rem 0.6rem', background: 'rgba(255,255,255,0.1)', borderRadius: '4px', fontSize: '0.8rem' }}>Python</span>
                  <span style={{ padding: '0.2rem 0.6rem', background: 'rgba(255,255,255,0.1)', borderRadius: '4px', fontSize: '0.8rem' }}>OpenAI API</span>
                </div>
              </div>
            </div>
          </div>
        </section>
        
        <CollaboratedCompanies title="Enterprises Powered By Zenith" />
      </main>
    </>
  );
}

import React from 'react';
import SEOHead from '../components/seo/SEOHead';
import Header from '../components/header/header';

export default function AboutPage() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "Zenith IT Solutions",
    "description": "A leading IT services company and professional marketplace.",
    "url": "https://zenithit.com"
  };

  return (
    <>
      <SEOHead 
        title="About Us | Zenith IT Solutions" 
        description="Learn more about Zenith IT Solutions, our mission, vision, and the expert team behind our professional IT platform." 
        schema={schema}
      />
      <Header />
      <main className="main-container">
        <section className="hero-section" style={{ padding: '3rem 0' }}>
          <h1 className="hero-heading" style={{ fontSize: '3rem' }}>About Zenith IT Solutions</h1>
          <p className="hero-subheading">Empowering Careers & Digital Solutions.</p>
        </section>
        
        <section className="about-content" style={{ marginBottom: '4rem', display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          <div className="glass-card">
            <h2 style={{ color: 'var(--secondary-color)', marginBottom: '1rem' }}>Our Mission & Vision</h2>
            <p style={{ lineHeight: '1.8', color: 'var(--text-light)' }}>
              At Zenith IT Solutions, our mission is to build the ultimate bridge between innovative businesses and top-tier technical talent. 
              We are more than just a digital agency; we are a holistic ecosystem where companies can find robust software solutions, freelancers can secure high-quality projects, and students can launch their careers through world-class internships and training programs.
            </p>
          </div>
          
          <div className="grid-container" style={{ marginTop: '0' }}>
            <div className="glass-card" style={{ textAlign: 'center' }}>
              <h3 style={{ fontSize: '2rem', color: '#10b981', marginBottom: '0.5rem' }}>500+</h3>
              <p>Students Mentored</p>
            </div>
            <div className="glass-card" style={{ textAlign: 'center' }}>
              <h3 style={{ fontSize: '2rem', color: '#3b82f6', marginBottom: '0.5rem' }}>120+</h3>
              <p>Projects Delivered</p>
            </div>
            <div className="glass-card" style={{ textAlign: 'center' }}>
              <h3 style={{ fontSize: '2rem', color: '#8b5cf6', marginBottom: '0.5rem' }}>50+</h3>
              <p>Partner Companies</p>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}

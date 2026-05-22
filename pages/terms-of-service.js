import React from 'react';
import SEOHead from '../components/seo/SEOHead';
import Header from '../components/header/header';

export default function TermsOfServicePage() {
  return (
    <>
      <SEOHead 
        title="Terms of Service | Zenith IT Solutions" 
        description="Read our terms of service before using our platform." 
      />
      <Header />
      <main className="main-container">
        <section className="hero-section" style={{ padding: '3rem 0', textAlign: 'center' }}>
          <h1 className="hero-heading" style={{ fontSize: '3rem' }}>Terms of Service</h1>
          <p className="hero-subheading">Effective Date: {new Date().toLocaleDateString()}</p>
        </section>
        
        <section className="glass-card" style={{ marginBottom: '4rem' }}>
          <h2 style={{ color: 'var(--secondary-color)', marginBottom: '1rem' }}>1. Acceptance of Terms</h2>
          <p style={{ color: 'var(--text-light)', marginBottom: '2rem', lineHeight: '1.6' }}>
            By accessing or using the Zenith IT Solutions platform, you agree to be bound by these Terms of Service. If you disagree with any part of the terms, then you may not access the service.
          </p>

          <h2 style={{ color: 'var(--secondary-color)', marginBottom: '1rem' }}>2. User Responsibilities</h2>
          <p style={{ color: 'var(--text-light)', marginBottom: '2rem', lineHeight: '1.6' }}>
            You are responsible for safeguarding the password that you use to access the platform and for any activities or actions under your password. You must provide accurate and complete information when registering an account.
          </p>

          <h2 style={{ color: 'var(--secondary-color)', marginBottom: '1rem' }}>3. Platform Rules</h2>
          <p style={{ color: 'var(--text-light)', marginBottom: '2rem', lineHeight: '1.6' }}>
            Users must not engage in any activity that interferes with or disrupts the platform. Freelancers and employers must communicate professionally and honor their respective project agreements.
          </p>
        </section>
      </main>
    </>
  );
}

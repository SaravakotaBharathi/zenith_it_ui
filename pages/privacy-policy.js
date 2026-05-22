import React from 'react';
import SEOHead from '../components/seo/SEOHead';
import Header from '../components/header/header';

export default function PrivacyPolicyPage() {
  return (
    <>
      <SEOHead 
        title="Privacy Policy | Zenith IT Solutions" 
        description="Read our privacy policy to understand how we handle your data." 
      />
      <Header />
      <main className="main-container">
        <section className="hero-section" style={{ padding: '3rem 0', textAlign: 'center' }}>
          <h1 className="hero-heading" style={{ fontSize: '3rem' }}>Privacy Policy</h1>
          <p className="hero-subheading">Effective Date: {new Date().toLocaleDateString()}</p>
        </section>
        
        <section className="glass-card" style={{ marginBottom: '4rem' }}>
          <h2 style={{ color: 'var(--secondary-color)', marginBottom: '1rem' }}>1. Information We Collect</h2>
          <p style={{ color: 'var(--text-light)', marginBottom: '2rem', lineHeight: '1.6' }}>
            When you register, apply for jobs, or use our services, we may collect personal information such as your name, email address, phone number, and professional details.
          </p>

          <h2 style={{ color: 'var(--secondary-color)', marginBottom: '1rem' }}>2. How We Use Your Information</h2>
          <p style={{ color: 'var(--text-light)', marginBottom: '2rem', lineHeight: '1.6' }}>
            We use the information we collect to provide, maintain, and improve our services. This includes connecting freelancers with clients, matching students with internships, and personalizing your dashboard experience.
          </p>

          <h2 style={{ color: 'var(--secondary-color)', marginBottom: '1rem' }}>3. Data Security</h2>
          <p style={{ color: 'var(--text-light)', marginBottom: '2rem', lineHeight: '1.6' }}>
            We implement industry-standard security measures to protect your personal information from unauthorized access, disclosure, or destruction.
          </p>
        </section>
      </main>
    </>
  );
}

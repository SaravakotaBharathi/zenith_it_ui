import React from 'react';
import SEOHead from '../components/seo/SEOHead';
import Header from '../components/header/header';

import ContactForm from '../components/contact-form/contact-form';

export default function ContactPage() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    "name": "Contact Zenith IT Solutions",
    "description": "Get in touch with us for your digital solutions or hiring needs."
  };

  return (
    <>
      <SEOHead 
        title="Contact Us | Zenith IT Solutions" 
        description="Reach out to Zenith IT Solutions for web development, app development, or to hire top tech talent." 
        schema={schema}
      />
      <Header />
      <main className="main-container">
        <section className="hero-section" style={{ padding: '3rem 0', textAlign: 'center' }}>
          <h1 className="hero-heading" style={{ fontSize: '3rem' }}>Contact Us</h1>
          <p className="hero-subheading">We would love to hear from you. Fill out the form below.</p>
        </section>
        
        <section className="contact-form-section" style={{ marginBottom: '4rem' }}>
          <ContactForm />
        </section>
      </main>
    </>
  );
}

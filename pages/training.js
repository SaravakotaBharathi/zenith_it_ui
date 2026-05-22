import React from 'react';
import SEOHead from '../components/seo/SEOHead';
import Header from '../components/header/header';
import CollaboratedCompanies from '../components/collaborated-companies/collaborated-companies';

export default function TrainingPage() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Course",
    "name": "Advanced Tech Training & Certification",
    "description": "Learn React, Next.js, Node.js, and AWS from industry experts.",
    "provider": {
      "@type": "Organization",
      "name": "Zenith IT Solutions"
    }
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "Are the classes live or pre-recorded?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "We offer both live instructor-led classes and pre-recorded video courses depending on the program you choose."
        }
      }
    ]
  };

  return (
    <>
      <SEOHead 
        title="IT Coaching & Training Courses" 
        description="Upskill your career with our online courses and live training in web development, Python, AWS, and AI." 
        schema={schema}
        faqSchema={faqSchema}
      />
      <Header />
      <main className="main-container">
        <section className="hero-section" style={{ padding: '3rem 0' }}>
          <h1 className="hero-heading" style={{ fontSize: '3rem' }}>Master the Latest Technologies</h1>
          <p className="hero-subheading">Join our certification programs and boost your career.</p>
        </section>
        
        <section className="courses-list" style={{ marginBottom: '4rem' }}>
          <div className="grid-container">
            <div className="glass-card glass-card-border">
              <h3 style={{ color: 'var(--secondary-color)', marginBottom: '0.5rem' }}>Full Stack Next.js & React</h3>
              <p style={{ color: 'var(--text-muted)', marginBottom: '1rem' }}>Master modern web development with our comprehensive bootcamp.</p>
              <div style={{ display: 'flex', gap: '1rem', fontSize: '0.9rem', marginBottom: '1.5rem' }}>
                <span>🕒 12 Weeks</span>
                <span>🎥 Live Classes</span>
              </div>
              <button className="btn-primary" style={{ width: '100%' }}>Enroll Now</button>
            </div>

            <div className="glass-card glass-card-border">
              <h3 style={{ color: 'var(--secondary-color)', marginBottom: '0.5rem' }}>AWS Cloud Architect</h3>
              <p style={{ color: 'var(--text-muted)', marginBottom: '1rem' }}>Prepare for your AWS certification with hands-on labs and projects.</p>
              <div style={{ display: 'flex', gap: '1rem', fontSize: '0.9rem', marginBottom: '1.5rem' }}>
                <span>🕒 8 Weeks</span>
                <span>🎥 Recorded + Q&A</span>
              </div>
              <button className="btn-primary" style={{ width: '100%' }}>Enroll Now</button>
            </div>

            <div className="glass-card glass-card-border">
              <h3 style={{ color: 'var(--secondary-color)', marginBottom: '0.5rem' }}>AI & Machine Learning</h3>
              <p style={{ color: 'var(--text-muted)', marginBottom: '1rem' }}>Dive deep into Python, Pandas, and building real-world AI models.</p>
              <div style={{ display: 'flex', gap: '1rem', fontSize: '0.9rem', marginBottom: '1.5rem' }}>
                <span>🕒 16 Weeks</span>
                <span>🎥 Live Classes</span>
              </div>
              <button className="btn-primary" style={{ width: '100%' }}>Enroll Now</button>
            </div>
          </div>
        </section>
        
        <CollaboratedCompanies title="Top Hiring Partners for our Students" />
      </main>
    </>
  );
}

import React from 'react';
import SEOHead from '../components/seo/SEOHead';
import Header from '../components/header/header';
import InternshipCard from '../components/internship-card/internship-card';
import CollaboratedCompanies from '../components/collaborated-companies/collaborated-companies';

export default function InternshipsPage() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "name": "IT Internships & Live Projects",
    "description": "Kickstart your career with our exclusive IT internships and live project opportunities at Zenith IT Solutions."
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "Do I get a certificate after the internship?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes, all successful interns receive a completion certificate and a letter of recommendation based on performance."
        }
      },
      {
        "@type": "Question",
        "name": "Are these internships paid?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "We offer both paid and unpaid internships depending on the company and the specific role."
        }
      }
    ]
  };

  return (
    <>
      <SEOHead 
        title="IT Internships & Live Projects" 
        description="Apply for internships in React, Node.js, AI/ML, and UI/UX. Work on live projects and get industry-recognized certificates." 
        schema={schema}
        faqSchema={faqSchema}
      />
      <Header />
      <main className="main-container">
        <section className="hero-section" style={{ padding: '3rem 0' }}>
          <h1 className="hero-heading" style={{ fontSize: '3rem' }}>Start Your IT Career</h1>
          <p className="hero-subheading">Gain hands-on experience with real-world projects.</p>
        </section>
        
        <section className="internships-list" style={{ marginBottom: '4rem' }}>
          <div className="grid-container">
            <InternshipCard 
              role="Frontend Developer Intern" 
              company="Tech Innovators Inc." 
              duration="6 Months" 
              stipend="$1500/mo" 
              skills={['React', 'JavaScript', 'CSS']} 
            />
            <InternshipCard 
              role="Data Science Intern" 
              company="Global AI Solutions" 
              duration="3 Months" 
              stipend="$2000/mo" 
              skills={['Python', 'Pandas', 'SQL']} 
            />
            <InternshipCard 
              role="Digital Marketing Intern" 
              company="Creative Studio" 
              duration="2 Months" 
              stipend="Unpaid" 
              skills={['SEO', 'Social Media', 'Content Writing']} 
            />
          </div>
        </section>

        <CollaboratedCompanies title="Partnered Organizations Offering Internships" />
      </main>
    </>
  );
}

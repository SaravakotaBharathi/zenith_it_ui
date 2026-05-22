import React from 'react';
import SEOHead from '../components/seo/SEOHead';
import Header from '../components/header/header';
import FreelancerCard from '../components/freelancer-card/freelancer-card';
import CollaboratedCompanies from '../components/collaborated-companies/collaborated-companies';

export default function FreelancersPage() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "name": "Hire Top Freelancers",
    "description": "Find and hire top freelance developers, designers, and marketers for your next project."
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "How does milestone payment work?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Clients deposit funds for a milestone. Once the freelancer completes the work and the client approves, the funds are released."
        }
      }
    ]
  };

  return (
    <>
      <SEOHead 
        title="Hire Expert Freelancers" 
        description="Browse thousands of skilled freelancers for your web development, UI/UX design, and AI projects. Secure payments and quality work guaranteed." 
        schema={schema}
        faqSchema={faqSchema}
      />
      <Header />
      <main className="main-container">
        <section className="hero-section" style={{ padding: '3rem 0' }}>
          <h1 className="hero-heading" style={{ fontSize: '3rem' }}>Hire the Best Freelancers</h1>
          <p className="hero-subheading">Post projects and connect with top talent worldwide.</p>
        </section>
        
        <section className="freelancers-list" style={{ marginBottom: '4rem' }}>
          <div className="grid-container">
            <FreelancerCard 
              name="Alex Johnson" 
              skills={['React', 'Next.js', 'Node.js']} 
              experience="5 Years" 
              projects="24" 
              rate="$45" 
            />
            <FreelancerCard 
              name="Sarah Williams" 
              skills={['UI/UX Design', 'Figma', 'Adobe XD']} 
              experience="3 Years" 
              projects="40" 
              rate="$55" 
            />
            <FreelancerCard 
              name="Michael Chang" 
              skills={['Python', 'Django', 'PostgreSQL']} 
              experience="6 Years" 
              projects="18" 
              rate="$60" 
            />
            <FreelancerCard 
              name="Emily Davis" 
              skills={['SEO', 'Content Marketing']} 
              experience="4 Years" 
              projects="50+" 
              rate="$35" 
            />
          </div>
        </section>

        <CollaboratedCompanies title="Agencies Working with our Freelancers" />
      </main>
    </>
  );
}

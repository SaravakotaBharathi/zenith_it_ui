import React from 'react';
import SEOHead from '../components/seo/SEOHead';
import Header from '../components/header/header';
import JobCard from '../components/job-card/job-card';
import CollaboratedCompanies from '../components/collaborated-companies/collaborated-companies';

export default function JobsPage() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "name": "Find the Best Tech Jobs",
    "description": "Browse the latest tech jobs, remote positions, and opportunities from top companies at Zenith IT Solutions."
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "How do I apply for a job?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "You can apply for any job by registering an account, completing your profile, and clicking the 'Apply' button on the job details page."
        }
      },
      {
        "@type": "Question",
        "name": "Are there remote job opportunities?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes, we list numerous remote job opportunities from companies worldwide."
        }
      }
    ]
  };

  return (
    <>
      <SEOHead 
        title="Find IT Jobs & Remote Work" 
        description="Explore the latest jobs in software development, AI, data science, and more. Apply for remote and onsite roles directly through Zenith IT Solutions." 
        schema={schema}
        faqSchema={faqSchema}
      />
      <Header />
      <main className="main-container">
        <section className="hero-section" style={{ padding: '3rem 0' }}>
          <h1 className="hero-heading" style={{ fontSize: '3rem' }}>Find Your Dream Job</h1>
          <p className="hero-subheading">Discover thousands of opportunities from top companies.</p>
        </section>
        
        <section className="jobs-list" style={{ marginBottom: '4rem' }}>
          <div className="grid-container">
            <JobCard 
              title="Senior React Developer" 
              company="Tech Innovators Inc." 
              location="Remote" 
              experience="3-5 Years" 
              salary="$90K - $120K" 
              workType="Remote" 
            />
            <JobCard 
              title="Machine Learning Engineer" 
              company="Global AI Solutions" 
              location="New York, NY" 
              experience="2+ Years" 
              salary="$110K - $150K" 
              workType="Hybrid" 
            />
            <JobCard 
              title="Full Stack Developer" 
              company="Cloud Systems" 
              location="Austin, TX" 
              experience="4+ Years" 
              salary="$100K - $130K" 
              workType="On-site" 
            />
            <JobCard 
              title="UI/UX Designer" 
              company="Creative Studio" 
              location="Remote" 
              experience="1-3 Years" 
              salary="$70K - $90K" 
              workType="Remote" 
            />
          </div>
        </section>

        <CollaboratedCompanies title="Top Companies Hiring Right Now" />
      </main>
    </>
  );
}

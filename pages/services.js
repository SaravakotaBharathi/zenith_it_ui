import React from 'react';
import SEOHead from '../components/seo/SEOHead';
import Header from '../components/header/header';
import ServiceCard from '../components/service-card/service-card';
import CollaboratedCompanies from '../components/collaborated-companies/collaborated-companies';

export default function ServicesPage() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": "IT Services & Digital Solutions",
    "provider": {
      "@type": "Organization",
      "name": "Zenith IT Solutions"
    },
    "description": "Professional web development, mobile apps, AI solutions, and digital marketing services."
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "Do you provide custom software development?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes, we specialize in building custom web applications, SaaS platforms, and enterprise software solutions."
        }
      }
    ]
  };

  return (
    <>
      <SEOHead 
        title="IT Services & Digital Solutions" 
        description="We provide top-notch web development, mobile app development, SEO, and cloud computing services to grow your business." 
        schema={schema}
        faqSchema={faqSchema}
      />
      <Header />
      <main className="main-container">
        <section className="hero-section" style={{ padding: '3rem 0' }}>
          <h1 className="hero-heading" style={{ fontSize: '3rem' }}>Our Digital Services</h1>
          <p className="hero-subheading">Transforming ideas into powerful digital experiences.</p>
        </section>
        
        <section className="services-list" style={{ marginBottom: '4rem' }}>
          <div className="grid-container">
            <ServiceCard 
              title="Website Development" 
              description="Custom, responsive websites built with modern frameworks like React and Next.js." 
              icon="💻" 
            />
            <ServiceCard 
              title="AI Automation" 
              description="Streamline your workflow with custom AI solutions and machine learning models." 
              icon="🤖" 
            />
            <ServiceCard 
              title="Digital Marketing" 
              description="Boost your online presence with data-driven SEO and marketing strategies." 
              icon="📈" 
            />
            <ServiceCard 
              title="Mobile App Development" 
              description="Native and cross-platform mobile apps for iOS and Android." 
              icon="📱" 
            />
            <ServiceCard 
              title="Cloud Infrastructure" 
              description="Secure and scalable cloud hosting setup and maintenance on AWS and Azure." 
              icon="☁️" 
            />
          </div>
        </section>

        <CollaboratedCompanies title="Enterprises Trusting Our Services" />
      </main>
    </>
  );
}

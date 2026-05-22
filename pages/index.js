import Head from 'next/head';
import Header from '../components/header/header';
import FeaturedCompany from '../components/featured-company/featured-company';
import JobCard from '../components/job-card/job-card';
import InternshipCard from '../components/internship-card/internship-card';
import FreelancerCard from '../components/freelancer-card/freelancer-card';
import ServiceCard from '../components/service-card/service-card';
import ContactForm from '../components/contact-form/contact-form';

export default function Home() {
  return (
    <>
      <Head>
        <title>ZenithIT Solutions | Job & Service Ecosystem</title>
        <meta name="description" content="Connect with companies, discover opportunities, hire professionals, and grow your business ecosystem." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      <Header />

      <main className="main-container">
        {/* HERO SECTION */}
        <section className="hero-section">
          <h1 className="hero-heading">Find Jobs, Internships, Freelancers & IT Services in One Platform</h1>
          <p className="hero-subheading">
            Connect with companies, discover opportunities, hire professionals, and grow your business ecosystem.
          </p>
          <div>
            <button className="btn-primary">Find Jobs</button>
            <button className="btn-secondary">Explore Companies</button>
          </div>
        </section>

        {/* CATEGORIES SECTION */}
        <section style={{ marginBottom: '4rem' }}>
          <h2>Browse Categories</h2>
          <div className="grid-container">
            {['Jobs', 'Internships', 'Freelancers', 'IT Services', 'Web Development', 'Mobile Apps', 'AI Solutions', 'Digital Marketing'].map((category, index) => (
              <div key={index} className="glass-card" style={{ textAlign: 'center' }}>
                <h3>{category}</h3>
              </div>
            ))}
          </div>
        </section>

        {/* STATISTICS SECTION */}
        <section style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <div className="grid-container">
            {['10K+ Jobs', '5K+ Freelancers', '2K+ Companies', '1M+ Platform Visits'].map((stat, i) => (
              <div key={i} className="glass-card">
                <h2 style={{ color: 'var(--secondary-color)', fontSize: '2rem' }}>{stat.split(' ')[0]}</h2>
                <p>{stat.split(' ').slice(1).join(' ')}</p>
              </div>
            ))}
          </div>
        </section>

        {/* FEATURED COMPANIES SECTION */}
        <section style={{ marginBottom: '4rem' }}>
          <h2>Featured Companies</h2>
          <div className="grid-container">
            <FeaturedCompany 
              name="Tech Innovators Inc." 
              location="San Francisco, CA" 
              services={['Web Dev', 'Cloud']} 
              openJobs={5} 
              openInternships={2} 
            />
            <FeaturedCompany 
              name="Global AI Solutions" 
              location="New York, NY" 
              services={['AI/ML', 'Data Science']} 
              openJobs={12} 
              openInternships={4} 
            />
            <FeaturedCompany 
              name="Creative Studio" 
              location="Remote" 
              services={['UI/UX Design', 'Branding']} 
              openJobs={3} 
              openInternships={1} 
            />
          </div>
        </section>

        {/* LATEST JOBS SECTION */}
        <section style={{ marginBottom: '4rem' }}>
          <h2>Latest Job Opportunities</h2>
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
          </div>
        </section>

        {/* LATEST INTERNSHIPS SECTION */}
        <section style={{ marginBottom: '4rem' }}>
          <h2>Latest Internships</h2>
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
          </div>
        </section>

        {/* FREELANCER MARKETPLACE SECTION */}
        <section style={{ marginBottom: '4rem' }}>
          <h2>Top Freelancers</h2>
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
          </div>
        </section>

        {/* SERVICES SECTION */}
        <section style={{ marginBottom: '4rem' }}>
          <h2>Our Services</h2>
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
          </div>
        </section>

        {/* CONTACT / LEAD GENERATION SECTION */}
        <section id="contact" style={{ marginBottom: '4rem' }}>
          <ContactForm />
        </section>

      </main>
    </>
  );
}

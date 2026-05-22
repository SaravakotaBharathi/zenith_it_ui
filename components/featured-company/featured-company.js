import React from 'react';


const FeaturedCompany = ({ name, location, services, openJobs, openInternships, logoUrl }) => {
  return (
    <div className="company-card">
      <div className="company-header">
        <div className="company-logo">
          {logoUrl ? <img src={logoUrl} alt={`${name} logo`} /> : <div className="logo-placeholder"></div>}
        </div>
        <div className="company-title">
          <h3>{name}</h3>
          <p className="location">{location}</p>
        </div>
      </div>
      
      <div className="company-body">
        <div className="services-tags">
          {services.map((service, index) => (
            <span key={index} className="tag">{service}</span>
          ))}
        </div>
        
        <div className="openings">
          <span className="opening-badge">{openJobs} Jobs</span>
          <span className="opening-badge">{openInternships} Internships</span>
        </div>
      </div>
      
      <div className="company-actions">
        <button className="btn-secondary small">Contact</button>
        <button className="btn-primary small">Visit Website</button>
      </div>
    </div>
  );
};

export default FeaturedCompany;

import React from 'react';

const CollaboratedCompanies = ({ title = "Trusted By Industry Leaders" }) => {
  const companies = [
    { name: "TechFlow", logo: "🚀" },
    { name: "DevGenius", logo: "⚡" },
    { name: "CloudNova", logo: "☁️" },
    { name: "AI Sync", logo: "🤖" },
    { name: "DataPeak", logo: "📊" },
    { name: "CodeStream", logo: "💻" },
  ];

  return (
    <section className="collaborated-section">
      <h3 className="collaborated-title">{title}</h3>
      <div className="companies-marquee">
        <div className="companies-track">
          {companies.map((company, index) => (
            <div key={index} className="company-logo-card">
              <span className="company-icon">{company.logo}</span>
              <span className="company-name">{company.name}</span>
            </div>
          ))}
          {/* Duplicate for infinite scroll effect */}
          {companies.map((company, index) => (
            <div key={`dup-${index}`} className="company-logo-card">
              <span className="company-icon">{company.logo}</span>
              <span className="company-name">{company.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CollaboratedCompanies;

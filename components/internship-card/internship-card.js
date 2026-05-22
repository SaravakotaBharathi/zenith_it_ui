import React from 'react';


const InternshipCard = ({ role, company, duration, stipend, skills }) => {
  return (
    <div className="internship-card">
      <div className="internship-header">
        <h3 className="internship-role">{role}</h3>
        <span className="duration-badge">{duration}</span>
      </div>
      
      <p className="internship-company">{company}</p>
      
      <div className="internship-details">
        <div className="detail-item">
          <span className="detail-label">Stipend:</span>
          <span className="stipend">{stipend}</span>
        </div>
      </div>

      <div className="skills-container">
        {skills.map((skill, index) => (
          <span key={index} className="skill-tag">{skill}</span>
        ))}
      </div>
      
      <div className="internship-actions">
        <button className="btn-primary">Apply Now</button>
      </div>
    </div>
  );
};

export default InternshipCard;

import React from 'react';


const JobCard = ({ title, company, location, experience, salary, workType }) => {
  return (
    <div className="job-card">
      <div className="job-header">
        <h3 className="job-title">{title}</h3>
        <span className="work-type">{workType}</span>
      </div>
      
      <p className="job-company">{company}</p>
      
      <div className="job-details">
        <div className="detail-item">
          <span className="detail-label">Location:</span>
          <span>{location}</span>
        </div>
        <div className="detail-item">
          <span className="detail-label">Experience:</span>
          <span>{experience}</span>
        </div>
        <div className="detail-item">
          <span className="detail-label">Salary:</span>
          <span className="salary">{salary}</span>
        </div>
      </div>
      
      <div className="job-actions">
        <button className="btn-primary">Apply Now</button>
      </div>
    </div>
  );
};

export default JobCard;

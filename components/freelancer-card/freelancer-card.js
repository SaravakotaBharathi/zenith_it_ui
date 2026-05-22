import React from 'react';


const FreelancerCard = ({ name, skills, experience, projects, rate, imageUrl }) => {
  return (
    <div className="freelancer-card">
      <div className="freelancer-header">
        <div className="profile-image">
          {imageUrl ? (
            <img src={imageUrl} alt={name} />
          ) : (
            <div className="image-placeholder">{name.charAt(0)}</div>
          )}
        </div>
        <div className="freelancer-info">
          <h3 className="freelancer-name">{name}</h3>
          <p className="freelancer-rate">{rate} / hr</p>
        </div>
      </div>
      
      <div className="freelancer-stats">
        <div className="stat">
          <span className="stat-value">{experience}</span>
          <span className="stat-label">Experience</span>
        </div>
        <div className="stat">
          <span className="stat-value">{projects}</span>
          <span className="stat-label">Projects</span>
        </div>
      </div>

      <div className="skills-container">
        {skills.map((skill, index) => (
          <span key={index} className="skill-tag">{skill}</span>
        ))}
      </div>
      
      <div className="freelancer-actions">
        <button className="btn-secondary">View Profile</button>
        <button className="btn-primary">Hire Now</button>
      </div>
    </div>
  );
};

export default FreelancerCard;

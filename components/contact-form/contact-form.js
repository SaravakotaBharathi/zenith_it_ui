import React from 'react';


const ContactForm = () => {
  return (
    <div className="contact-form-container">
      <div className="contact-header">
        <h2>Get in Touch</h2>
        <p>Whether you're a company hiring, a student looking for an internship, or a freelancer seeking projects, we're here to connect you.</p>
      </div>
      
      <form className="lead-form">
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="fullName">Full Name</label>
            <input type="text" id="fullName" placeholder="John Doe" required />
          </div>
          <div className="form-group">
            <label htmlFor="email">Email Address</label>
            <input type="email" id="email" placeholder="john@example.com" required />
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="phone">Phone Number</label>
            <input type="tel" id="phone" placeholder="+1 234 567 8900" />
          </div>
          <div className="form-group">
            <label htmlFor="company">Company / Institute Name (Optional)</label>
            <input type="text" id="company" placeholder="Acme Corp" />
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="inquiryType">What are you looking for?</label>
          <select id="inquiryType" required>
            <option value="">Select your objective...</option>
            <option value="post-job">Post a Job / Hire Talent (Company)</option>
            <option value="find-job">Looking for a Job / Freelance Project (Freelancer)</option>
            <option value="find-internship">Apply for an Internship (Student)</option>
            <option value="training">Enroll in Training / Coaching</option>
            <option value="web-dev">Request Web/App Development Services</option>
            <option value="marketing">Request Digital Marketing Services</option>
            <option value="other">General Inquiry</option>
          </select>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="budget">Estimated Budget / Expected Salary (Optional)</label>
            <select id="budget">
              <option value="not-sure">Not sure yet</option>
              <option value="under-1k">Under $1,000 / Unpaid Internship</option>
              <option value="1k-5k">$1,000 - $5,000</option>
              <option value="5k-10k">$5,000 - $10,000</option>
              <option value="10k-plus">$10,000+</option>
            </select>
          </div>
          <div className="form-group">
            <label htmlFor="contactMethod">Preferred Contact Method</label>
            <select id="contactMethod">
              <option value="email">Email</option>
              <option value="phone">Phone Call</option>
              <option value="whatsapp">WhatsApp</option>
            </select>
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="description">Message / Description</label>
          <textarea id="description" rows="4" placeholder="Tell us more about your requirements, skills, or what you need help with..." required></textarea>
        </div>

        <button type="submit" className="btn-primary form-submit">Submit Request</button>
      </form>
    </div>
  );
};

export default ContactForm;

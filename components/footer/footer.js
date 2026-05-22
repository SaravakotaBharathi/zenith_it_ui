import React from 'react';
import Link from 'next/link';
import Image from 'next/image';

const Footer = () => {
  return (
    <footer className="main-footer">
      <div className="main-container footer-container">
        <div className="footer-brand">
          <Link href="/" className="logo" style={{ marginBottom: '1rem', display: 'flex' }}>
            <Image src="/footerlogo.png" alt="Logo" width={100} height={100} />
          </Link>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', maxWidth: '300px', lineHeight: '1.6' }}>
            Empowering Careers & Digital Solutions. The ultimate platform for hiring, freelancing, and learning.
          </p>
        </div>

        <div className="footer-links">
          <h4>Platform</h4>
          <Link href="/jobs">Jobs</Link>
          <Link href="/freelancers">Freelancers</Link>
          <Link href="/internships">Internships</Link>
          <Link href="/training">Training</Link>
        </div>

        <div className="footer-links">
          <h4>Company</h4>
          <Link href="/about">About Us</Link>
          <Link href="/services">Services</Link>
          <Link href="/portfolio">Portfolio</Link>
          <Link href="/contact">Contact</Link>
        </div>

        <div className="footer-links">
          <h4>Legal</h4>
          <Link href="/privacy-policy">Privacy Policy</Link>
          <Link href="/terms-of-service">Terms of Service</Link>
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} Zenith IT Solutions. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;

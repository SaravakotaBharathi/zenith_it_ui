import React from 'react';
import SEOHead from '../components/seo/SEOHead';
import Header from '../components/header/header';
import Link from 'next/link';

export default function RegisterPage() {
  return (
    <>
      <SEOHead 
        title="Register | Zenith IT Solutions" 
        description="Create an account on Zenith IT Solutions to find jobs, hire freelancers, or request IT services." 
      />
      <Header />
      <main className="auth-container">
        <div className="auth-card">
          <h1>Create an Account</h1>
          <p>Join as a Student, Freelancer, Employer, or Client</p>
          <div className="placeholder-content">
            <p>Registration form will go here...</p>
          </div>
          <p className="auth-switch">
            Already have an account? <Link href="/login">Login here</Link>
          </p>
        </div>
      </main>
    </>
  );
}

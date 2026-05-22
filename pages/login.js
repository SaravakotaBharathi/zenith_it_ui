import React from 'react';
import SEOHead from '../components/seo/SEOHead';
import Header from '../components/header/header';
import Link from 'next/link';

export default function LoginPage() {
  return (
    <>
      <SEOHead 
        title="Login | Zenith IT Solutions" 
        description="Sign in to your Zenith IT Solutions account to access your dashboard, projects, and applications." 
      />
      <Header />
      <main className="main-container" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '70vh' }}>
        <div className="glass-card" style={{ maxWidth: '400px', width: '100%', textAlign: 'center' }}>
          <h1 style={{ marginBottom: '0.5rem' }}>Welcome Back</h1>
          <p style={{ color: 'var(--text-muted)', marginBottom: '2rem' }}>Login to your account</p>
          
          <form style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', textAlign: 'left' }}>
            <div>
              <label htmlFor="email" style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>Email Address</label>
              <input 
                type="email" 
                id="email" 
                placeholder="john@example.com" 
                required 
                style={{ width: '100%', padding: '0.8rem', borderRadius: '8px', border: '1px solid var(--glass-border)', background: 'rgba(255, 255, 255, 0.05)', color: '#fff', fontSize: '1rem' }}
              />
            </div>
            <div>
              <label htmlFor="pin" style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>6-Digit PIN</label>
              <input 
                type="password" 
                id="pin" 
                placeholder="••••••" 
                required 
                maxLength="6"
                pattern="\d{6}"
                title="Please enter exactly 6 digits"
                style={{ width: '100%', padding: '0.8rem', borderRadius: '8px', border: '1px solid var(--glass-border)', background: 'rgba(255, 255, 255, 0.05)', color: '#fff', fontSize: '1rem', letterSpacing: '0.5rem', textAlign: 'center' }}
              />
            </div>
            
            <button type="submit" className="btn-primary" style={{ width: '100%', marginTop: '1rem', padding: '1rem' }}>Secure Login</button>
          </form>

          <p style={{ marginTop: '2rem', color: 'var(--text-muted)' }}>
            Don't have an account? <Link href="/register" style={{ color: 'var(--secondary-color)', fontWeight: '600' }}>Register here</Link>
          </p>
        </div>
      </main>
    </>
  );
}

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import Link from 'next/link';
import Image from 'next/image';

const Header = () => {
  const router = useRouter();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Close menu when route changes and handle body scroll
  useEffect(() => {
    setIsMenuOpen(false);
  }, [router.pathname]);

  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => { document.body.style.overflow = 'unset'; }
  }, [isMenuOpen]);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'Freelancing', path: '/freelancers' },
    { name: 'Internships', path: '/internships' },
    { name: 'Jobs', path: '/jobs' },
    { name: 'Training', path: '/training' },
    { name: 'Portfolio', path: '/portfolio' },
    { name: 'Blogs', path: '/blogs' },
    { name: 'Contact', path: '/contact' }
  ];

  return (
    <header className="main-header">
      <div className="header-container">
        <Link href="/" className="logo">
          <Image src="/logo.png" alt="Logo" width={50} height={50} />
        </Link>

        {/* Mobile Menu Toggle */}
        <button className="mobile-menu-btn" onClick={() => setIsMenuOpen(!isMenuOpen)}>
          {isMenuOpen ? '✖' : '☰'}
        </button>

        <div className={`nav-wrapper ${isMenuOpen ? 'active-menu' : ''}`}>
          <nav className="nav-links">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                href={link.path}
                className={router.pathname === link.path ? 'active-link' : ''}
              >
                {link.name}
              </Link>
            ))}
          </nav>

          <div className="header-actions">
            <input type="text" placeholder="Search..." className="search-bar" />
            <Link href="/login" className="btn-secondary login-btn" style={{ textDecoration: 'none' }}>Login</Link>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;

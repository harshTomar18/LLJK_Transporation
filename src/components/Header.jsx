import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Globe, Menu, X, Phone, Mail, MapPin, Twitter, Linkedin, Instagram } from 'lucide-react';
import './Header.css';

const Header = () => {
    const [scrolled, setScrolled] = useState(false);
    const [headerHeight, setHeaderHeight] = useState(0);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const headerRef = useRef(null);
    const navigate = useNavigate();

    // Prevent body scroll when mobile menu is open
    useEffect(() => {
        if (mobileMenuOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }
        return () => {
            document.body.style.overflow = '';
        };
    }, [mobileMenuOpen]);

    // Measure the header height dynamically
    useEffect(() => {
        if (!headerRef.current) return;
        const observer = new ResizeObserver(() => {
            setHeaderHeight(headerRef.current.offsetHeight);
        });
        observer.observe(headerRef.current);
        setHeaderHeight(headerRef.current.offsetHeight);
        return () => observer.disconnect();
    }, []);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const toggleMobileMenu = () => {
        setMobileMenuOpen(!mobileMenuOpen);
    };

    const handleMobileNavClick = (e, path) => {
        e.preventDefault();
        setMobileMenuOpen(false);
        navigate(path);
        window.scrollTo(0, 0);
    };

    return (
        <header className={`header-container ${scrolled ? 'scrolled' : ''}`} ref={headerRef}>
            {/* Top Bar - Solid Orange Secondary Nav */}
            <div className="top-bar">
                <div className="container top-bar-container">
                    <div className="top-bar-nav">
                        <span className="nav-link-hover"><Phone size={13} /> Phone: +91 522 2201383</span>
                        <span className="nav-link-hover"><Mail size={13} /> Email: info@lljk.com</span>
                        <span className="nav-link-hover"><MapPin size={13} /> Location: Lucknow, Uttar Pradesh, India</span>
                    </div>
                    <div className="top-bar-right">
                        <span className="nav-link-hover" style={{ fontWeight: 600 }}>Follow Us:</span>
                        <a href="#" aria-label="Facebook" className="nav-link-hover"><Globe size={13} /></a>
                        <a href="#" aria-label="Twitter" className="nav-link-hover"><Twitter size={13} /></a>
                        <a href="#" aria-label="Instagram" className="nav-link-hover"><Instagram size={13} /></a>
                        <a href="#" aria-label="LinkedIn" className="nav-link-hover"><Linkedin size={13} /></a>
                    </div>
                </div>
            </div>

            {/* Main Bar */}
            <div className={`container main-bar-container ${scrolled ? 'scrolled' : ''}`}>
                <button
                    className="header-logo-btn"
                    onClick={() => {
                        navigate('/');
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0, display: 'flex', alignItems: 'center', gap: '8px' }}
                >
                    <div className="logo-wrapper" style={{ display: 'flex', alignItems: 'center', gap: '8px', textAlign: 'left' }}>
                        <svg viewBox="0 0 24 24" width="28" height="28" className="logo-arrow-icon" style={{ transform: 'rotate(0deg)' }}>
                            <path d="M21 3L3 10.5L9.75 14.25L13.5 21L21 3Z" fill="var(--color-primary)" />
                        </svg>
                        <div className="logo-text-block" style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', lineHeight: 1.1 }}>
                            <span className="logo-text-main" style={{ fontSize: '1.45rem', fontWeight: 800, letterSpacing: '-0.02em', display: 'flex', alignItems: 'center' }}>
                                <span style={{ color: 'var(--color-text-main)' }}>LLJK</span>
                            </span>
                            <span className="logo-text-sub" style={{ fontSize: '0.55rem', fontWeight: 700, letterSpacing: '0.15em', color: 'var(--color-text-muted)', textTransform: 'uppercase', marginTop: '-1px' }}>
                                C & F AGENTS & LOGISTICS
                            </span>
                        </div>
                    </div>
                </button>

                <nav className="primary-nav">
                    <button className="nav-item-btn" onClick={() => { navigate('/'); window.scrollTo(0, 0); }}>Home</button>
                    <button className="nav-item-btn" onClick={() => { navigate('/services'); window.scrollTo(0, 0); }}>Services</button>
                    <button className="nav-item-btn" onClick={() => { navigate('/infrastructure'); window.scrollTo(0, 0); }}>Infrastructure</button>
                    <button className="nav-item-btn" onClick={() => { navigate('/gallery'); window.scrollTo(0, 0); }}>Gallery</button>
                    <button className="nav-item-btn" onClick={() => { navigate('/contact-us'); window.scrollTo(0, 0); }}>Contact</button>
                    <button className="nav-item-btn" onClick={() => { navigate('/partners'); window.scrollTo(0, 0); }}>Partners</button>
                </nav>

                {/* Right Actions - Search, Free Quote, and Hamburger circles */}
                <div className="right-actions-desktop" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    <button className="search-circle-btn" aria-label="Search" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: '38px', height: '38px', borderRadius: '50%', backgroundColor: '#F1F5F9', border: 'none', color: '#0F172A', cursor: 'pointer', transition: 'all 0.2s' }}>
                        <Search size={16} />
                    </button>
                    
                    <button className="btn btn-primary header-quote-btn" onClick={() => navigate('/contact-us')} style={{ borderRadius: '9999px', fontSize: '0.85rem', padding: '0.6rem 1.4rem', border: 'none', fontWeight: 600 }}>
                        Free Quote ↗
                    </button>
                    
                    <button className="hamburger-circle-btn" onClick={toggleMobileMenu} aria-label="Toggle menu" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: '38px', height: '38px', borderRadius: '50%', backgroundColor: '#0F172A', border: 'none', color: '#FFFFFF', cursor: 'pointer', transition: 'all 0.2s' }}>
                        {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
                    </button>
                </div>
            </div>

            {/* Divider line below main bar */}
            <div className="header-divider"></div>

            {/* Mobile Full Screen Menu */}
            <div className={`mobile-menu-overlay ${mobileMenuOpen ? 'open' : ''}`} style={{ top: headerHeight, height: `calc(100vh - ${headerHeight}px)` }}>
                <div className="mobile-menu-inner">
                    <ul className="mobile-nav-list">
                        <li className="mobile-nav-item">
                            <button className="mobile-nav-btn" onClick={(e) => handleMobileNavClick(e, '/')}>Home</button>
                        </li>
                        <li className="mobile-nav-item">
                            <button className="mobile-nav-btn" onClick={(e) => handleMobileNavClick(e, '/services')}>Services</button>
                        </li>
                        <li className="mobile-nav-item">
                            <button className="mobile-nav-btn" onClick={(e) => handleMobileNavClick(e, '/infrastructure')}>Infrastructure</button>
                        </li>
                        <li className="mobile-nav-item">
                            <button className="mobile-nav-btn" onClick={(e) => handleMobileNavClick(e, '/gallery')}>Gallery</button>
                        </li>
                        <li className="mobile-nav-item">
                            <button className="mobile-nav-btn" onClick={(e) => handleMobileNavClick(e, '/contact-us')}>Contact</button>
                        </li>
                        <li className="mobile-nav-item">
                            <button className="mobile-nav-btn" onClick={(e) => handleMobileNavClick(e, '/partners')}>Partners</button>
                        </li>
                    </ul>
                </div>
            </div>
        </header>
    );
};

export default Header;


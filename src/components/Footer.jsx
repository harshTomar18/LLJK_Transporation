import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Facebook, Twitter, Instagram, Linkedin, Send, ArrowUp } from 'lucide-react';
import './Footer.css';

const Footer = () => {
    const navigateImpl = useNavigate();
    const [showScrollTop, setShowScrollTop] = useState(false);
    const [email, setEmail] = useState('');

    const navigate = (path) => {
        window.scrollTo(0, 0);
        navigateImpl(path);
    };

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 300) {
                setShowScrollTop(true);
            } else {
                setShowScrollTop(false);
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const scrollToTop = () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    };

    const handleNavClick = (e, path) => {
        e.preventDefault();
        navigate(path);
    };

    const handleSubscribeSubmit = (e) => {
        e.preventDefault();
        alert(`Subscribed successfully: ${email}`);
        setEmail('');
    };

    return (
        <footer className="footer-section" style={{ backgroundImage: `url('https://images.unsplash.com/photo-1574269909862-7e1d70bb8078?q=80&w=1600&auto=format&fit=crop')` }}>
            <div className="footer-overlay"></div>
            
            <div className="container footer-body-wrapper">
                
                {/* 1. Newsletter subscription bar */}
                <div className="footer-newsletter-row">
                    <h2 className="newsletter-title">
                        Subscribe Our<br />
                        Newsletter
                    </h2>
                    <form className="newsletter-form" onSubmit={handleSubscribeSubmit}>
                        <div className="newsletter-input-wrapper">
                            <input 
                                type="email" 
                                className="newsletter-input" 
                                placeholder="Your Email" 
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required 
                            />
                            <button type="submit" className="newsletter-submit-btn">
                                Subscribe <Send size={16} />
                            </button>
                        </div>
                    </form>
                </div>

                {/* 2. Floating Main Footer Card */}
                <div className="footer-main-card">
                    <div className="footer-card-grid">
                        
                        {/* Column 1: Brand Info */}
                        <div className="footer-grid-col brand-col">
                            <div className="logo-wrapper footer-card-logo">
                                <svg viewBox="0 0 24 24" width="28" height="28" className="logo-arrow-icon">
                                    <path d="M21 3L3 10.5L9.75 14.25L13.5 21L21 3Z" fill="var(--color-primary)" />
                                </svg>
                                <div className="logo-text-block">
                                    <span className="logo-text-main">
                                        <span style={{ color: '#FFFFFF' }}>LLJK</span>
                                    </span>
                                    <span className="logo-text-sub">
                                        C & F AGENTS & LOGISTICS
                                    </span>
                                </div>
                            </div>
                            <p className="brand-description">
                                Decades of commitment to excellence makes us the undisputed choice for Supply Chain Management and C&F services across Uttar Pradesh.
                            </p>
                            <div className="footer-social-row">
                                <a href="#" aria-label="Facebook" className="social-circle-outline">
                                    <Facebook size={16} strokeWidth={2} />
                                </a>
                                <a href="#" aria-label="X / Twitter" className="social-circle-outline">
                                    <Twitter size={16} strokeWidth={2} />
                                </a>
                                <a href="#" aria-label="Instagram" className="social-circle-outline">
                                    <Instagram size={16} strokeWidth={2} />
                                </a>
                                <a href="#" aria-label="LinkedIn" className="social-circle-outline">
                                    <Linkedin size={16} strokeWidth={2} />
                                </a>
                            </div>
                        </div>

                        {/* Column 2: Quick Links */}
                        <div className="footer-grid-col links-col">
                            <h3 className="footer-col-title">Quick Links</h3>
                            <ul className="footer-links-list">
                                <li><a href="#" onClick={(e) => handleNavClick(e, '/')}>Home</a></li>
                                <li><a href="#" onClick={(e) => handleNavClick(e, '/services')}>Our Services</a></li>
                                <li><a href="#" onClick={(e) => handleNavClick(e, '/infrastructure')}>Infrastructure</a></li>
                                <li><a href="#" onClick={(e) => handleNavClick(e, '/gallery')}>Behind The Lens</a></li>
                                <li><a href="#" onClick={(e) => handleNavClick(e, '/partners')}>Our Partners</a></li>
                                <li><a href="#" onClick={(e) => handleNavClick(e, '/contact-us')}>Contact Us</a></li>
                            </ul>
                        </div>

                        {/* Column 3: Our Services */}
                        <div className="footer-grid-col links-col">
                            <h3 className="footer-col-title">Specialized Services</h3>
                            <ul className="footer-links-list">
                                <li><a href="#" onClick={(e) => handleNavClick(e, '/services')}>Healthcare Cold Chain</a></li>
                                <li><a href="#" onClick={(e) => handleNavClick(e, '/services')}>Fine Jewelry Shipping</a></li>
                                <li><a href="#" onClick={(e) => handleNavClick(e, '/services')}>Heavy Construction Cargo</a></li>
                                <li><a href="#" onClick={(e) => handleNavClick(e, '/services')}>QSR &amp; Food Logistics</a></li>
                                <li><a href="#" onClick={(e) => handleNavClick(e, '/infrastructure')}>Havelock Road Cooler Hub</a></li>
                                <li><a href="#" onClick={(e) => handleNavClick(e, '/infrastructure')}>Kanpur Road Cold Hub</a></li>
                            </ul>
                        </div>

                        {/* Column 4: Opening Hours */}
                        <div className="footer-grid-col hours-col">
                            <h3 className="footer-col-title">Operational Hours</h3>
                            <div className="hours-list">
                                <div className="hours-row">
                                    <span className="hours-day">Week Days</span>
                                    <span className="hours-time">09.00 - 19.00</span>
                                </div>
                                <div className="hours-row">
                                    <span className="hours-day">Saturday</span>
                                    <span className="hours-time">09.00 - 15.00</span>
                                </div>
                                <div className="hours-row">
                                    <span className="hours-day">Sunday</span>
                                    <span className="hours-time">On-Call Support</span>
                                </div>
                            </div>
                            <button className="footer-contact-btn" onClick={() => navigate('/contact-us')}>
                                Contact Us
                            </button>
                        </div>

                    </div>
                </div>

                {/* 3. Footer Bottom Bar */}
                <div className="footer-bottom-bar">
                    <p className="copyright-text">
                        Copyright © 2026 <span className="copyright-brand">LLJK</span> All Rights Reserved.
                    </p>
                    <div className="footer-bottom-links">
                        <a href="#" onClick={(e) => handleNavClick(e, '#')}>Privacy Policy</a>
                        <span className="divider">|</span>
                        <a href="#" onClick={(e) => handleNavClick(e, '#')}>Terms &amp; Condition</a>
                    </div>
                </div>

            </div>

            {/* Back to Top Scroll Button */}
            <button 
                className={`footer-scroll-top-btn ${showScrollTop ? 'visible' : ''}`}
                onClick={scrollToTop}
                aria-label="Back to top"
            >
                <ArrowUp size={18} strokeWidth={2.5} />
            </button>

        </footer>
    );
};

export default Footer;

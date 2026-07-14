import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AnimateOnScroll } from '../hooks/useIntersectionObserver';
import { Truck, Phone, Award } from 'lucide-react';
import './AboutCompany.css';

const AboutCompany = () => {
    const navigate = useNavigate();
    const [activeTab, setActiveTab] = useState('mission');

    const tabData = {
        mission: {
            title: 'Our Mission',
            image: 'https://images.unsplash.com/photo-1578575437130-527eed3abbec?q=80&w=600&auto=format&fit=crop',
            paragraphs: [
                'Our mission is to deliver strategic logistics and supply chain solutions that create long-term value for clients.',
                'We support project development, investment planning, and consultancy with expert guidance.'
            ]
        },
        vision: {
            title: 'Our Vision',
            image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=600&auto=format&fit=crop',
            paragraphs: [
                'Our vision is to build the world\'s most reliable, digital, and sustainable intermodal transport network.',
                'We leverage advanced analytics, carbon-neutral fleets, and real-time visibility to connect global markets.'
            ]
        },
        history: {
            title: 'Our History',
            image: 'https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?q=80&w=600&auto=format&fit=crop',
            paragraphs: [
                'Founded in 2001, we grew from a regional container carrier into an international logistics leader.',
                'Over two decades, we have completed over 2.5 million cargo deliveries across 120 countries.'
            ]
        }
    };

    return (
        <section className="section about-company-section" id="about-company">
            <div className="about-company-container">
                <div className="about-company-grid">

                    {/* ── LEFT: Collage ── */}
                    <div className="about-collage-container">

                        {/* 1. Manager (top-right tall card) */}
                        <AnimateOnScroll animation="slide-right" delay={100} className="card-manager">
                            <div className="collage-card">
                                <img
                                    src="https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?q=80&w=600&auto=format&fit=crop"
                                    alt="Logistics Manager"
                                    className="collage-img"
                                />
                            </div>
                            {/* Badge outside collage-card so overflow:hidden doesn't clip it */}
                            <div className="experience-badge">
                                <span>25+ Years Experience</span>
                            </div>
                        </AnimateOnScroll>

                        {/* 2. Truck (bottom-left wide card) */}
                        <AnimateOnScroll animation="slide-right" delay={300} className="card-truck">
                            <div className="collage-card">
                                <img
                                    src="https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?q=80&w=600&auto=format&fit=crop"
                                    alt="Logistics Trucking"
                                    className="collage-img"
                                />
                            </div>
                            {/* Orange container accent outside card */}
                            <div className="collage-orange-container">
                                <div className="container-ribs">
                                    {[...Array(10)].map((_, i) => (
                                        <div key={i} className="container-rib" />
                                    ))}
                                </div>
                                <div className="container-bar" />
                                <div className="container-latch" />
                            </div>
                        </AnimateOnScroll>

                        {/* 3. Circle (bottom-right) */}
                        <AnimateOnScroll animation="slide-right" delay={500} className="card-warehouse">
                            <div className="collage-card">
                                <img
                                    src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=600&auto=format&fit=crop"
                                    alt="Shipping Containers"
                                    className="collage-img"
                                />
                            </div>
                        </AnimateOnScroll>

                        {/* Rotating emblem */}
                        <div className="collage-center-emblem">
                            <div className="emblem-rotating-text">
                                <svg viewBox="0 0 100 100" width="95" height="95">
                                    <path
                                        id="circlePath"
                                        d="M 50,50 m -37,0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0"
                                        fill="none"
                                    />
                                    <text fontStyle="normal" fontSize="8" fontWeight="700" fill="#0f172a" letterSpacing="1.8px">
                                        <textPath href="#circlePath">
                                            BEST LOGISTIC SERVICES • BEST SERVICES •
                                        </textPath>
                                    </text>
                                </svg>
                            </div>
                            <div className="emblem-icon-core">
                                <Award size={18} color="#FFFFFF" />
                            </div>
                        </div>

                    </div>

                    {/* ── RIGHT: Content ── */}
                    <div className="about-content-panel">

                        <AnimateOnScroll animation="fade-up" delay={100}>
                            <div className="about-company-subtitle">
                                <Truck size={16} />
                                <span>ABOUT OUR COMPANY</span>
                            </div>
                        </AnimateOnScroll>

                        <AnimateOnScroll animation="fade-up" delay={200}>
                            <h2 className="about-company-heading">
                                Our services increase the productivity of your work.
                            </h2>
                        </AnimateOnScroll>

                        <AnimateOnScroll animation="fade-up" delay={300}>
                            <p className="about-company-desc">
                                Our global logistics expertise, advanced supply chain technology &amp; customized
                                logistics solutions will help you analyze, develop, and implement successful strategies.
                            </p>
                        </AnimateOnScroll>

                        {/* Tabs */}
                        <AnimateOnScroll animation="fade-up" delay={400}>
                            <div className="about-tabs-list">
                                {Object.keys(tabData).map((tabKey) => (
                                    <button
                                        key={tabKey}
                                        className={`about-tab-btn${activeTab === tabKey ? ' active' : ''}`}
                                        onClick={() => setActiveTab(tabKey)}
                                    >
                                        {tabData[tabKey].title}
                                    </button>
                                ))}
                            </div>
                        </AnimateOnScroll>

                        {/* Tab body */}
                        <div className="about-tab-content-wrapper">
                            <div className="about-tab-content-card">
                                <div className="tab-image-box">
                                    <img
                                        src={tabData[activeTab].image}
                                        alt={tabData[activeTab].title}
                                        className="tab-content-img"
                                    />
                                </div>
                                <div className="tab-text-box">
                                    {tabData[activeTab].paragraphs.map((p, idx) => (
                                        <p key={idx} className="tab-p-text">{p}</p>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Accent tagline */}
                        <AnimateOnScroll animation="fade-up" delay={500}>
                            <p className="about-accent-tagline">
                                We specialize in delivering strategic guidance, project development support,
                            </p>
                        </AnimateOnScroll>

                        {/* CTA */}
                        <AnimateOnScroll animation="fade-up" delay={600}>
                            <div className="about-cta-action-row">
                                <button className="about-cta-btn" onClick={() => navigate('/contact-us')}>
                                    About Us ↗
                                </button>

                                <div className="about-phone-box">
                                    <div className="phone-icon-circle">
                                        <Phone size={20} fill="#FFFFFF" color="#FFFFFF" />
                                    </div>
                                    <div className="phone-text-wrapper">
                                        <span className="phone-label">Call Us Any Time:</span>
                                        <span className="phone-number">148 359 505 285</span>
                                    </div>
                                </div>
                            </div>
                        </AnimateOnScroll>

                    </div>

                </div>
            </div>
        </section>
    );
};

export default AboutCompany;

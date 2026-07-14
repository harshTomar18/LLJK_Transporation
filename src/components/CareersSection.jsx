import React from 'react';
import { AnimateOnScroll } from '../hooks/useIntersectionObserver';
import './CareersSection.css';

const CareersSection = () => {
    return (
        <section id="careers" className="cta-section bg-grid-pattern">
            {/* Top Block: The Massive Dark Quote */}
            <div className="cta-quote-block">
                <div className="container">
                    <AnimateOnScroll animation="fade-up">
                        <h2 className="cta-giant-quote">
                            DELIVERING TRUST,<br />
                            SPEED, AND<br />
                            SUSTAINABILITY EVERY<br />
                            SINGLE MILE
                        </h2>
                    </AnimateOnScroll>
                </div>
            </div>

            {/* Bottom Block: The Split Action Area */}
            <div className="cta-split-block">
                <div className="container">
                    <div className="cta-split-grid">

                        {/* Left Column: Contact */}
                        <AnimateOnScroll animation="fade-up" delay={200}>
                            <div className="cta-action-column">
                                <div className="cta-accent-border"></div>
                                <div className="cta-action-content">
                                    <h3 className="cta-action-title">Have a question?</h3>
                                    <p className="cta-action-subtitle">Send us a message</p>
                                    <a href="/contact-us" className="btn cta-btn-pink">
                                        Contact us
                                    </a>
                                </div>
                            </div>
                        </AnimateOnScroll>

                        {/* Right Column: Careers */}
                        <AnimateOnScroll animation="fade-up" delay={400}>
                            <div className="cta-action-column">
                                <div className="cta-accent-border"></div>
                                <div className="cta-action-content">
                                    <h3 className="cta-action-title">Careers at LLJK</h3>
                                    <p className="cta-action-subtitle">Unleash your potential</p>
                                    <a href="/careers" className="btn cta-btn-pink">
                                        Visit careers
                                    </a>
                                </div>
                            </div>
                        </AnimateOnScroll>

                    </div>
                </div>
            </div>
        </section>
    );
};

export default CareersSection;

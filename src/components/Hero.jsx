import React from 'react';
import { useNavigate } from 'react-router-dom';
import { AnimateOnScroll } from '../hooks/useIntersectionObserver';
import { ArrowUpRight } from 'lucide-react';
import heroTruck from '../assets/hero-3.webp';
import './Hero.css';

const Hero = () => {
    const navigate = useNavigate();

    return (
        <section className="hero-split-section">
            {/* Background layer: Cargo harbor */}
            <div className="hero-bg-layer" style={{ backgroundImage: `url('https://images.unsplash.com/photo-1578575437130-527eed3abbec?q=80&w=1600&auto=format&fit=crop')` }}>
                <div className="hero-bg-overlay"></div>
            </div>

            {/* Left Content (Overlay text) */}
            <div className="hero-left-main-info">
                <AnimateOnScroll animation="slide-right" delay={100}>
                    <div className="hero-split-badge-pill">
                        <span className="hero-split-badge-dot"></span>
                        PLAN, TRANSPORT AND FINISH
                    </div>
                </AnimateOnScroll>

                <AnimateOnScroll animation="slide-right" delay={300}>
                    <h1 className="hero-split-title-main">
                        Choose Your Next<br />
                        Big Step
                    </h1>
                </AnimateOnScroll>

                <AnimateOnScroll animation="slide-right" delay={500}>
                    <p className="hero-split-desc-main">
                        Streamlining your logistics with transportation solutions timely deliveries and exceptional service worldwide.
                    </p>
                </AnimateOnScroll>

                <AnimateOnScroll animation="slide-right" delay={700}>
                    <div className="hero-split-actions-row">
                        <button className="btn btn-primary hero-quote-action-btn" onClick={() => navigate('/contact-us')}>
                            Free Quote! <ArrowUpRight size={16} />
                        </button>
                        
                        <div className="hero-stats-wrapper">
                            <div className="hero-avatar-stack">
                                <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop&crop=face" alt="Driver" className="hero-stack-avatar-img" />
                                <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&h=80&fit=crop&crop=face" alt="Logistics coordinator" className="hero-stack-avatar-img" />
                                <img src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=80&h=80&fit=crop&crop=face" alt="Shipper Manager" className="hero-stack-avatar-img" />
                                <div className="hero-avatar-counter">2.5M</div>
                            </div>
                            <span className="hero-avatar-meta-label">Order Commplete</span>
                        </div>
                    </div>
                </AnimateOnScroll>
            </div>

            {/* Right Panel: Truck stripe & orange accents */}
            <div className="hero-truck-stripe-container">
                {/* Truck slanted image (pre-masked, transparent background) */}
                <img 
                    src={heroTruck} 
                    alt="Sunset Highway Truck" 
                    className="hero-truck-stripe-img" 
                />

                {/* Left diagonal orange stripe */}
                <div className="hero-orange-line-left"></div>

                {/* Right diagonal orange stripe */}
                <div className="hero-orange-line-right"></div>

                {/* Bottom-right orange wedge */}
                <div className="hero-bottom-right-wedge"></div>
            </div>
        </section>
    );
};

export default Hero;

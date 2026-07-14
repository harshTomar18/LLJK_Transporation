import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { Plus } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import './Partners.css';

const PARTNERS_LIST = [
    {
        id: 1,
        name: "Abbott",
        tagline: "A Promise for Life",
        category: "Healthcare",
        color: "#008ac9",
        bg: "#ebf5fb"
    },
    {
        id: 2,
        name: "Alembic",
        tagline: "Touching Lives over 100 years",
        category: "Pharmaceuticals",
        color: "#0c5da5",
        bg: "#eaf2f8"
    },
    {
        id: 3,
        name: "CADILA",
        tagline: "Pharmaceuticals Limited",
        category: "Pharmaceuticals",
        color: "#1d1d52",
        bg: "#ececf5"
    },
    {
        id: 4,
        name: "Abbott Healthcare",
        tagline: "Primary Care Services",
        category: "Healthcare",
        color: "#e06b00",
        bg: "#fdf3eb"
    },
    {
        id: 5,
        name: "Concept Pharmaceuticals",
        tagline: "Integrity & Commitment",
        category: "Pharmaceuticals",
        color: "#0e778a",
        bg: "#e7f6f8"
    },
    {
        id: 6,
        name: "Indian Drugs & Pharma",
        tagline: "A Govt of India Undertaking",
        category: "Public Sector",
        color: "#ca4e00",
        bg: "#fdf2ea"
    },
    {
        id: 7,
        name: "Medley",
        tagline: "Integrity in Medicine",
        category: "Pharmaceuticals",
        color: "#007da5",
        bg: "#e5f5fa"
    },
    {
        id: 8,
        name: "RPG Life Sciences",
        tagline: "Inspired by Challenge",
        category: "Healthcare",
        color: "#1e2e6d",
        bg: "#eceef7"
    },
    {
        id: 9,
        name: "Himalaya",
        tagline: "Herbal Healthcare",
        category: "FMCG / Wellness",
        color: "#026c4f",
        bg: "#e6f5f1"
    },
    {
        id: 10,
        name: "WANBURY",
        tagline: "Towards Better Healthcare",
        category: "Pharmaceuticals",
        color: "#000000",
        accent: "#f58220",
        bg: "#f6f6f6"
    },
    {
        id: 11,
        name: "Reynolds",
        tagline: "The pen the world prefers",
        category: "Writing Instruments",
        color: "#da251c",
        bg: "#fdf1f0"
    },
    {
        id: 12,
        name: "Piramal",
        tagline: "knowledge action care",
        category: "Healthcare",
        color: "#bc4f00",
        bg: "#fdf2e9"
    },
    {
        id: 13,
        name: "Dr. Oetker",
        tagline: "Quality Food Products",
        category: "Food / FMCG",
        color: "#e2001a",
        bg: "#fef0f1"
    },
    {
        id: 14,
        name: "Troikaa",
        tagline: "Imagine. Innovate.",
        category: "Pharmaceuticals",
        color: "#bd0a2f",
        bg: "#fef0f2"
    },
    {
        id: 15,
        name: "ICPA",
        tagline: "vision to a healthy future",
        category: "Healthcare",
        color: "#034ea2",
        bg: "#e6f0fa"
    }
];

const Partners = () => {
    const navigate = useNavigate();

    return (
        <>
            <Header />
            <div className="subpage-banner" style={{ backgroundImage: `url('https://images.unsplash.com/photo-1574269909862-7e1d70bb8078?q=80&w=1600&auto=format&fit=crop')` }}>
                <div className="subpage-banner-overlay"></div>
                <div className="container subpage-banner-container">
                    <div className="subpage-banner-info">
                        <span className="subpage-banner-badge">Alliances</span>
                        <h1 className="subpage-banner-title">Our Strategic Partners</h1>
                    </div>
                </div>
            </div>

            <main className="partners-blog-page" style={{ paddingTop: '0px' }}>
                <div className="partners-blog-container" style={{ paddingTop: '40px' }}>
                    
                    {/* Tagline block */}
                    <div className="partners-blog-header-bottom" style={{ marginBottom: '40px' }}>
                        <p className="partners-blog-subtitle">
                            Some of the best known companies, whose names are given below have reposed their faith in us by appointing us as their Strategic Partners for supply chain services for Uttar Pradesh at Lucknow.
                        </p>
                        <button className="partners-blog-view-all-btn" onClick={() => navigate('/contact-us')}>
                            Become a Partner
                        </button>
                    </div>

                    {/* Featured Alliance Card */}
                    <article className="partners-featured-post" onClick={() => navigate('/contact-us')}>
                        <div className="partners-featured-left">
                            <div className="partners-featured-img-wrapper">
                                <img 
                                    src="https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=800&auto=format&fit=crop" 
                                    alt="L.L.J.K. Corporate Alliances" 
                                />
                            </div>
                        </div>
                        
                        <div className="partners-featured-right">
                            <span className="partners-must-read-badge">Core Partnership</span>
                            <h2 className="partners-featured-title">Decades of Trusted Collaboration</h2>
                            <p className="partners-featured-desc">
                                We represent leading names in pharmaceuticals, healthcare, writing instruments, and food products, coordinating secure storage, maintaining rigorous cold chains, and ensuring priority round-the-clock dispatches across Lucknow and Uttar Pradesh.
                            </p>
                            
                            <div className="partners-featured-footer">
                                <span className="partners-featured-author">Lucrative Alliance Networks</span>
                                <span className="partners-category-badge" style={{ backgroundColor: 'var(--color-primary)' }}>
                                    Uttar Pradesh Network
                                </span>
                            </div>
                        </div>
                    </article>

                    {/* Partners Grid */}
                    <section className="partners-blog-grid">
                        {PARTNERS_LIST.map((partner) => (
                            <div className="partners-grid-card" key={partner.id} onClick={() => navigate('/contact-us')}>
                                <div className="partners-image-wrapper" style={{ backgroundColor: partner.bg }}>
                                    
                                    {/* Styled Logo Initials */}
                                    <div className="partners-logo-content" style={{ color: partner.color }}>
                                        {partner.name === "WANBURY" ? (
                                            <span>
                                                WAN<span style={{ color: partner.accent }}>BURY</span>
                                            </span>
                                        ) : partner.name}
                                        <div style={{ fontSize: '8px', fontWeight: 500, color: '#666666', marginTop: '4px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                                            {partner.tagline}
                                        </div>
                                    </div>

                                    {/* Hover overlays */}
                                    <div className="partners-plus-circle">
                                        <Plus size={20} />
                                    </div>
                                    
                                    {/* Corner Brackets */}
                                    <div className="partners-bracket partners-bracket-tl"></div>
                                    <div className="partners-bracket partners-bracket-tr"></div>
                                    <div className="partners-bracket partners-bracket-bl"></div>
                                    <div className="partners-bracket partners-bracket-br"></div>
                                </div>
                                <div className="partners-card-info">
                                    <h3 className="partners-card-title">{partner.name}</h3>
                                    <span 
                                        className="partners-category-badge" 
                                        style={{ backgroundColor: partner.color }}
                                    >
                                        {partner.category}
                                    </span>
                                </div>
                            </div>
                        ))}
                    </section>

                </div>
            </main>
            <Footer />
        </>
    );
};

export default Partners;

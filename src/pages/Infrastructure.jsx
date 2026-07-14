import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { Plus, Thermometer, Zap, Shield, Monitor, Network, Users } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import './Infrastructure.css';

const LOCATIONS_DATA = [
    {
        id: 1,
        title: "L.L.J.K. Medical Services",
        subtitle: "Havelock Road Lucknow",
        details: "Office and attached warehouse facility matching international quality norms. Equipped with walk-in coolers and commercial refrigerators/AC rooms to enable maintenance of cold chains for vaccines.",
        image: "https://images.unsplash.com/photo-1530026405186-ed1ea0ac7a63?q=80&w=800&auto=format&fit=crop",
        category: "Havelock Road",
        category_color: "#7d1a4a"
    },
    {
        id: 2,
        title: "L.L.J.K. Pharmaceuticals Pvt. Ltd",
        subtitle: "Kanpur Road Lucknow",
        details: "Spacious attached warehousing built at logistically convenient locations for free round-the-clock vehicle movements, dedicated to cold chain product distribution.",
        image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?q=80&w=800&auto=format&fit=crop",
        category: "Kanpur Road",
        category_color: "#a63e2d"
    },
    {
        id: 3,
        title: "L.L.J.K. Logistics",
        subtitle: "Transportnagar Lucknow",
        details: "150,000 sq. ft. attached warehouse with another 40,000 sq. ft. office/godown nearing completion. Features modern offices for our Principals & staff.",
        image: "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?q=80&w=800&auto=format&fit=crop",
        category: "Transportnagar",
        category_color: "#2c4c34"
    }
];

const FACILITIES_DATA = [
    {
        icon: <Thermometer size={24} />,
        name: "Cold Chain Storage",
        desc: "Walk-in coolers, AC rooms, and commercial refrigerators with local courier tie-ups to maintain rigid cold chains for vaccines."
    },
    {
        icon: <Zap size={24} />,
        name: "Power Backup & Redundancy",
        desc: "Complete backup generators and uninterrupted power supply (UPS) systems to keep operations running 24/7."
    },
    {
        icon: <Shield size={24} />,
        name: "Burglar Alarm System",
        desc: "Active safety monitoring and burglar alarm networks installed across all hygienic storage points."
    },
    {
        icon: <Monitor size={24} />,
        name: "Conference & Support Services",
        desc: "Modern conference rooms and dedicated principal cabins available at each location for smooth operations."
    },
    {
        icon: <Network size={24} />,
        name: "VSAT & IT Systems",
        desc: "Advanced computing rigs backed by VSAT links, broadband, and email servers for fast data processing and transfer."
    },
    {
        icon: <Users size={24} />,
        name: "Dedicated Staff & Training",
        desc: "Loyal teams assigned to each Principal, supported by regular training seminars, workshops, and performance reviews."
    }
];

const Infrastructure = () => {
    const navigate = useNavigate();

    return (
        <>
            <Header />
            <div className="subpage-banner" style={{ backgroundImage: `url('https://images.unsplash.com/photo-1574269909862-7e1d70bb8078?q=80&w=1600&auto=format&fit=crop')` }}>
                <div className="subpage-banner-overlay"></div>
                <div className="container subpage-banner-container">
                    <div className="subpage-banner-info">
                        <span className="subpage-banner-badge">Operations</span>
                        <h1 className="subpage-banner-title">Our Infrastructure</h1>
                    </div>
                </div>
            </div>

            <main className="inf-blog-page" style={{ paddingTop: '0px' }}>
                <div className="inf-blog-container" style={{ paddingTop: '40px' }}>
                    
                    {/* Tagline block */}
                    <div className="inf-blog-header-bottom" style={{ marginBottom: '40px' }}>
                        <p className="inf-blog-subtitle">
                            Our offices and warehouses are built at logistically convenient locations giving us the advantage for free round the clock, movement of vehicles. Our offices offer well defined areas for our Principals & staff, with all support services for smooth operations. Modern conference rooms are available in each of our offices for use by our Principals.
                        </p>
                        <button className="inf-blog-view-all-btn" onClick={() => navigate('/contact-us')}>
                            Request Info
                        </button>
                    </div>

                    {/* Featured Post (Future Expansion Project) */}
                    <article className="inf-featured-post" onClick={() => navigate('/contact-us')}>
                        <div className="inf-featured-left">
                            <div className="inf-image-wrapper">
                                <img 
                                    src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=800&auto=format&fit=crop" 
                                    alt="Lucknow Expansion Projects" 
                                />
                                
                                {/* Hover overlay center plus circle */}
                                <div className="inf-plus-circle">
                                    <Plus size={28} />
                                </div>
                                
                                {/* Corner Brackets */}
                                <div className="inf-bracket inf-bracket-tl"></div>
                                <div className="inf-bracket inf-bracket-tr"></div>
                                <div className="inf-bracket inf-bracket-bl"></div>
                                <div className="inf-bracket inf-bracket-br"></div>
                            </div>
                        </div>
                        
                        <div className="inf-featured-right">
                            <span className="inf-must-read-badge">Future Expansion</span>
                            <h2 className="inf-featured-title">State of the Art Warehousing &amp; Lucknow Plots</h2>
                            <p className="inf-featured-desc">
                                We have acquired 2 plots of 10,000 sq. ft. each in Transportnagar Lucknow on which we plan to construct approximately 100,000 sq. ft. of State of the Art godown space. Built in keeping with the very latest technologies &amp; global storage requirements &amp; practices.
                            </p>
                            
                            <div className="inf-featured-footer">
                                <span className="inf-featured-author">Planning Phase</span>
                                <span className="inf-category-badge" style={{ backgroundColor: '#1a2b8c' }}>
                                    Lucknow Project
                                </span>
                            </div>
                        </div>
                    </article>

                    {/* Locations Grid */}
                    <section className="inf-blog-grid">
                        {LOCATIONS_DATA.map((loc) => (
                            <article className="inf-grid-card" key={loc.id} onClick={() => navigate('/contact-us')}>
                                <div className="inf-image-wrapper">
                                    <img src={loc.image} alt={loc.title} />
                                    
                                    {/* Hover overlay center plus circle */}
                                    <div className="inf-plus-circle">
                                        <Plus size={28} />
                                    </div>
                                    
                                    {/* Corner Brackets */}
                                    <div className="inf-bracket inf-bracket-tl"></div>
                                    <div className="inf-bracket inf-bracket-tr"></div>
                                    <div className="inf-bracket inf-bracket-bl"></div>
                                    <div className="inf-bracket inf-bracket-br"></div>
                                </div>
                                <div className="inf-card-info" style={{ flexDirection: 'column' }}>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', width: '100%' }}>
                                        <h3 className="inf-card-title">{loc.title}</h3>
                                        <span 
                                            className="inf-category-badge" 
                                            style={{ backgroundColor: loc.category_color }}
                                        >
                                            {loc.category}
                                        </span>
                                    </div>
                                    <span style={{ fontSize: '12px', color: 'var(--color-primary)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em', marginTop: '4px' }}>
                                        {loc.subtitle}
                                    </span>
                                    <p className="inf-card-desc">{loc.details}</p>
                                </div>
                            </article>
                        ))}
                    </section>

                    {/* Differing Section: Facilities & Technology */}
                    <section className="inf-facilities-section">
                        <h2 className="inf-facilities-title">Technical Specifications &amp; Features</h2>
                        
                        <div className="inf-facilities-grid">
                            {FACILITIES_DATA.map((fac, idx) => (
                                <div className="inf-facility-card" key={idx}>
                                    <div className="inf-facility-icon-circle">
                                        {fac.icon}
                                    </div>
                                    <h3 className="inf-facility-name">{fac.name}</h3>
                                    <p className="inf-facility-desc">{fac.desc}</p>
                                </div>
                            ))}
                        </div>
                    </section>

                </div>
            </main>
            <Footer />
        </>
    );
};

export default Infrastructure;

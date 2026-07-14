import React from 'react';
import Header from '../components/Header';
import Hero from '../components/Hero';
import AboutSection from '../components/AboutSection';
import Footer from '../components/Footer';
import { Plus, Thermometer, Zap, Shield, Network } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import './Home.css';

const HOME_GRID_DATA = [
    {
        id: 1,
        title: "Decades of Commitment to Excellence",
        category: "Legacy",
        category_color: "#7d1a4a",
        image: "https://images.unsplash.com/photo-1578575437130-527eed3abbec?q=80&w=800&auto=format&fit=crop"
    },
    {
        id: 2,
        title: "Undisputed Logistics Choice for Uttar Pradesh",
        category: "Network",
        category_color: "#2c4c34",
        image: "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?q=80&w=800&auto=format&fit=crop"
    },
    {
        id: 3,
        title: "Rising to the Demanding Service Sector Challenges",
        category: "Efficiency",
        category_color: "#1a2b8c",
        image: "https://images.unsplash.com/photo-1524522173746-f628baad3644?q=80&w=800&auto=format&fit=crop"
    }
];

const Home = () => {
    const navigate = useNavigate();

    return (
        <>
            <Header />
            <main>
                <Hero />
                
                <section className="home-blog-section">
                    <div className="home-blog-container">
                        
                        {/* Header */}
                        <header className="home-blog-header">
                            <span className="home-blog-badge">Overview</span>
                            <h2 className="home-blog-title">Professionalism &amp; Efficiency</h2>
                            
                            <div className="home-blog-header-bottom">
                                <p className="home-blog-subtitle">
                                    LLJK is a name, synonymous to professionalism and efficiency. Decades of commitment to excellence makes us the undisputed choice for Supply Chain Management / Logistic Service Provider for Uttar Pradesh. We have risen to the challenge of the demanding service sector and have carved a name for ourselves in this industry.
                                </p>
                                <button className="home-blog-view-all-btn" onClick={() => navigate('/services')}>
                                    Explore Services
                                </button>
                            </div>
                        </header>

                        {/* Featured Post (Our Mission Statement) */}
                        <article className="home-featured-post" onClick={() => navigate('/services')}>
                            <div className="home-featured-left">
                                <div className="home-image-wrapper">
                                    <img 
                                        src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=800&auto=format&fit=crop" 
                                        alt="LLJK Logistics Mission" 
                                    />
                                    
                                    {/* Hover overlay center plus circle */}
                                    <div className="home-plus-circle">
                                        <Plus size={28} />
                                    </div>
                                    
                                    {/* Corner Brackets */}
                                    <div className="home-bracket home-bracket-tl"></div>
                                    <div className="home-bracket home-bracket-tr"></div>
                                    <div className="home-bracket home-bracket-bl"></div>
                                    <div className="home-bracket home-bracket-br"></div>
                                </div>
                            </div>
                            
                            <div className="home-featured-right">
                                <span className="home-must-read-badge">Our Mission</span>
                                <h2 className="home-featured-title">Values-Driven &amp; Customized Services</h2>
                                <p className="home-featured-desc">
                                    Our mission is to provide value added, innovative, reliable, cost effective, system driven yet customized services to our Principals &amp; customers with state of the art infrastructure and resources.
                                </p>
                                
                                <div className="home-featured-footer">
                                    <span className="home-featured-author">LLJK Core Philosophy</span>
                                    <span className="home-category-badge" style={{ backgroundColor: 'var(--color-primary)' }}>
                                        Mission Statement
                                    </span>
                                </div>
                            </div>
                        </article>

                        {/* Standard Grid */}
                        <section className="home-blog-grid">
                            {HOME_GRID_DATA.map((item) => (
                                <article className="home-grid-card" key={item.id} onClick={() => navigate('/services')}>
                                    <div className="home-image-wrapper">
                                        <img src={item.image} alt={item.title} />
                                        
                                        {/* Hover overlay center plus circle */}
                                        <div className="home-plus-circle">
                                            <Plus size={28} />
                                        </div>
                                        
                                        {/* Corner Brackets */}
                                        <div className="home-bracket home-bracket-tl"></div>
                                        <div className="home-bracket home-bracket-tr"></div>
                                        <div className="home-bracket home-bracket-bl"></div>
                                        <div className="home-bracket home-bracket-br"></div>
                                    </div>
                                    <div className="home-card-info">
                                        <h3 className="home-card-title">{item.title}</h3>
                                        <span 
                                            className="home-category-badge" 
                                            style={{ backgroundColor: item.category_color }}
                                        >
                                            {item.category}
                                        </span>
                                    </div>
                                </article>
                            ))}
                        </section>

                    </div>
                </section>

                {/* Services Section */}
                <section className="home-blog-section home-services-preview" style={{ borderTop: '1px solid #f0f0f0', paddingTop: '60px' }}>
                    <div className="home-blog-container" style={{ paddingTop: '0px' }}>
                        <header className="home-blog-header">
                            <span className="home-blog-badge">Sectors</span>
                            <h2 className="home-blog-title">Our Specialized Services</h2>
                            <div className="home-blog-header-bottom">
                                <p className="home-blog-subtitle">
                                    Specialized logistics and supply chain integrations designed for complex industrial sectors. We guarantee security, timing, and precision.
                                </p>
                                <button className="home-blog-view-all-btn" onClick={() => navigate('/services')}>
                                    View All Services
                                </button>
                            </div>
                        </header>

                        <div className="home-blog-grid">
                            <article className="home-grid-card" onClick={() => navigate('/services')}>
                                <div className="home-image-wrapper">
                                    <img src="https://images.unsplash.com/photo-1530026405186-ed1ea0ac7a63?q=80&w=800&auto=format&fit=crop" alt="Cold Chain Logistics" />
                                    <div className="home-plus-circle"><Plus size={28} /></div>
                                    <div className="home-bracket home-bracket-tl"></div>
                                    <div className="home-bracket home-bracket-tr"></div>
                                    <div className="home-bracket home-bracket-bl"></div>
                                    <div className="home-bracket home-bracket-br"></div>
                                </div>
                                <div className="home-card-info">
                                    <h3 className="home-card-title">Healthcare &amp; Pharmaceuticals Cold Chain Logistics</h3>
                                    <span className="home-category-badge" style={{ backgroundColor: '#7d1a4a' }}>Healthcare</span>
                                </div>
                            </article>

                            <article className="home-grid-card" onClick={() => navigate('/services')}>
                                <div className="home-image-wrapper">
                                    <img src="https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=800&auto=format&fit=crop" alt="Fine Jewelry Logistics" />
                                    <div className="home-plus-circle"><Plus size={28} /></div>
                                    <div className="home-bracket home-bracket-tl"></div>
                                    <div className="home-bracket home-bracket-tr"></div>
                                    <div className="home-bracket home-bracket-bl"></div>
                                    <div className="home-bracket home-bracket-br"></div>
                                </div>
                                <div className="home-card-info">
                                    <h3 className="home-card-title">Fine Jewelry &amp; High-Value Luxury Cargo</h3>
                                    <span className="home-category-badge" style={{ backgroundColor: '#a63e2d' }}>Luxury Goods</span>
                                </div>
                            </article>

                            <article className="home-grid-card" onClick={() => navigate('/services')}>
                                <div className="home-image-wrapper">
                                    <img src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?q=80&w=800&auto=format&fit=crop" alt="Heavy Construction Logistics" />
                                    <div className="home-plus-circle"><Plus size={28} /></div>
                                    <div className="home-bracket home-bracket-tl"></div>
                                    <div className="home-bracket home-bracket-tr"></div>
                                    <div className="home-bracket home-bracket-bl"></div>
                                    <div className="home-bracket home-bracket-br"></div>
                                </div>
                                <div className="home-card-info">
                                    <h3 className="home-card-title">Real Estate &amp; Heavy Construction Cargo</h3>
                                    <span className="home-category-badge" style={{ backgroundColor: '#2c4c34' }}>Construction</span>
                                </div>
                            </article>
                        </div>
                    </div>
                </section>

                {/* Infrastructure Advantage Section */}
                <section className="home-blog-section home-inf-preview" style={{ borderTop: '1px solid #f0f0f0', paddingTop: '60px' }}>
                    <div className="home-blog-container" style={{ paddingTop: '0px' }}>
                        <header className="home-blog-header">
                            <span className="home-blog-badge">Operations</span>
                            <h2 className="home-blog-title">Our Infrastructure Advantage</h2>
                            <div className="home-blog-header-bottom">
                                <p className="home-blog-subtitle">
                                    Equipped with state-of-the-art warehouses and attached units in Havelock Road, Kanpur Road, and Transportnagar Lucknow for round-the-clock dispatches.
                                </p>
                                <button className="home-blog-view-all-btn" onClick={() => navigate('/infrastructure')}>
                                    Explore Infrastructure
                                </button>
                            </div>
                        </header>

                        <div className="home-inf-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '24px', marginTop: '20px' }}>
                            <div className="home-inf-card" style={{ padding: '24px', border: '1px solid #f0f0f0', borderRadius: '16px', backgroundColor: '#fcfcfc', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                                <div style={{ width: '40px', height: '40px', borderRadius: '50%', backgroundColor: 'rgba(255, 85, 34, 0.08)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--color-primary)' }}>
                                    <Thermometer size={20} />
                                </div>
                                <h3 style={{ fontFamily: 'Outfit, sans-serif', fontSize: '18px', fontWeight: 600, margin: 0 }}>Cold Chain Storage</h3>
                                <p style={{ fontSize: '13px', color: '#666666', lineHeight: 1.5, margin: 0 }}>Walk-in coolers, AC rooms, and commercial refrigerators to maintain rigid vaccine chains.</p>
                            </div>

                            <div className="home-inf-card" style={{ padding: '24px', border: '1px solid #f0f0f0', borderRadius: '16px', backgroundColor: '#fcfcfc', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                                <div style={{ width: '40px', height: '40px', borderRadius: '50%', backgroundColor: 'rgba(255, 85, 34, 0.08)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--color-primary)' }}>
                                    <Zap size={20} />
                                </div>
                                <h3 style={{ fontFamily: 'Outfit, sans-serif', fontSize: '18px', fontWeight: 600, margin: 0 }}>Power Backup</h3>
                                <p style={{ fontSize: '13px', color: '#666666', lineHeight: 1.5, margin: 0 }}>Generator rigs and uninterrupted power supplies to keep temperature monitors running 24/7.</p>
                            </div>

                            <div className="home-inf-card" style={{ padding: '24px', border: '1px solid #f0f0f0', borderRadius: '16px', backgroundColor: '#fcfcfc', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                                <div style={{ width: '40px', height: '40px', borderRadius: '50%', backgroundColor: 'rgba(255, 85, 34, 0.08)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--color-primary)' }}>
                                    <Shield size={20} />
                                </div>
                                <h3 style={{ fontFamily: 'Outfit, sans-serif', fontSize: '18px', fontWeight: 600, margin: 0 }}>Security Alarms</h3>
                                <p style={{ fontSize: '13px', color: '#666666', lineHeight: 1.5, margin: 0 }}>Active burglary and safety monitoring systems installed across all hygienic storage points.</p>
                            </div>

                            <div className="home-inf-card" style={{ padding: '24px', border: '1px solid #f0f0f0', borderRadius: '16px', backgroundColor: '#fcfcfc', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                                <div style={{ width: '40px', height: '40px', borderRadius: '50%', backgroundColor: 'rgba(255, 85, 34, 0.08)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--color-primary)' }}>
                                    <Network size={20} />
                                </div>
                                <h3 style={{ fontFamily: 'Outfit, sans-serif', fontSize: '18px', fontWeight: 600, margin: 0 }}>VSAT &amp; IT Systems</h3>
                                <p style={{ fontSize: '13px', color: '#666666', lineHeight: 1.5, margin: 0 }}>Advanced computing rigs backed by VSAT links and local email servers for fast data transfer.</p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Strategic Alliances Section */}
                <section className="home-blog-section home-partners-preview" style={{ borderTop: '1px solid #f0f0f0', paddingTop: '60px' }}>
                    <div className="home-blog-container" style={{ paddingTop: '0px' }}>
                        <header className="home-blog-header">
                            <span className="home-blog-badge">Alliances</span>
                            <h2 className="home-blog-title">Strategic Partner Alliances</h2>
                            <div className="home-blog-header-bottom">
                                <p className="home-blog-subtitle">
                                    Some of the best known global brands have reposed their faith in us for supply chain services in Uttar Pradesh.
                                </p>
                                <button className="home-blog-view-all-btn" onClick={() => navigate('/partners')}>
                                    View All Partners
                                </button>
                            </div>
                        </header>

                        <div className="home-partners-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '20px', marginTop: '20px' }}>
                            {[
                                { name: "Abbott", tag: "A Promise for Life", color: "#008ac9", bg: "#ebf5fb" },
                                { name: "Alembic", tag: "Touching Lives", color: "#0c5da5", bg: "#eaf2f8" },
                                { name: "CADILA", tag: "Pharmaceuticals", color: "#1d1d52", bg: "#ececf5" },
                                { name: "Abbott Healthcare", tag: "Primary Care Services", color: "#e06b00", bg: "#fdf3eb" },
                                { name: "Himalaya", tag: "Herbal Healthcare", color: "#026c4f", bg: "#e6f5f1" },
                                { name: "Piramal", tag: "Knowledge Action Care", color: "#bc4f00", bg: "#fdf2e9" },
                                { name: "Dr. Oetker", tag: "Quality Food Products", color: "#e2001a", bg: "#fef0f1" },
                                { name: "Reynolds", tag: "Writing Instruments", color: "#da251c", bg: "#fdf1f0" }
                            ].map((p, idx) => (
                                <div key={idx} className="home-partner-logo-card" onClick={() => navigate('/partners')} style={{
                                    height: '100px',
                                    borderRadius: '16px',
                                    border: '1px solid #f0f0f0',
                                    backgroundColor: p.bg,
                                    display: 'flex',
                                    flexDirection: 'column',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    padding: '12px',
                                    cursor: 'pointer'
                                }}>
                                    <span style={{ fontFamily: 'Outfit, sans-serif', fontSize: '16px', fontWeight: 700, color: p.color }}>{p.name}</span>
                                    <span style={{ fontSize: '9px', color: '#666666', marginTop: '4px', textAlign: 'center' }}>{p.tag}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                <AboutSection />
            </main>
            <Footer />
        </>
    );
};

export default Home;

import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { Plus } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import './Services.css';

const SERVICES_DATA = [
    {
        id: 1,
        type: 'featured',
        badge: 'Specialized',
        title: 'Healthcare & Pharmaceuticals Cold Chain Logistics',
        description: 'Delivering sensitive medical supplies, vaccines, and laboratory components under ultra-tight temperature requirements. Powered by active refrigeration, secure environment monitors, and priority port routing.',
        author: 'By TransHub Medical Team',
        category: 'Healthcare',
        category_color: '#7d1a4a',
        media_url: 'https://images.unsplash.com/photo-1530026405186-ed1ea0ac7a63?q=80&w=800&auto=format&fit=crop',
    },
    {
        id: 2,
        type: 'standard',
        badge: null,
        title: 'Fine Jewelry & High-Value Luxury Cargo',
        description: null,
        author: null,
        category: 'Luxury Goods',
        category_color: '#a63e2d',
        media_url: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=800&auto=format&fit=crop',
    },
    {
        id: 3,
        type: 'standard',
        badge: null,
        title: 'Real Estate Development & Heavy Construction Cargo',
        description: null,
        author: null,
        category: 'Construction',
        category_color: '#2c4c34',
        media_url: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?q=80&w=800&auto=format&fit=crop',
    },
    {
        id: 4,
        type: 'standard',
        badge: null,
        title: 'Fresh Foods & Quick-Service Restaurant Logistics',
        description: null,
        author: null,
        category: 'Cold Chain',
        category_color: '#1a2b8c',
        media_url: 'https://images.unsplash.com/photo-1542838132-92c53300491e?q=80&w=800&auto=format&fit=crop',
    }
];

const Services = () => {
    const navigate = useNavigate();

    const featuredService = SERVICES_DATA.find(s => s.type === 'featured') || SERVICES_DATA[0];
    const standardServices = SERVICES_DATA.filter(s => s.id !== featuredService?.id);

    return (
        <>
            <Header />
            <div className="subpage-banner" style={{ backgroundImage: `url('https://images.unsplash.com/photo-1574269909862-7e1d70bb8078?q=80&w=1600&auto=format&fit=crop')` }}>
                <div className="subpage-banner-overlay"></div>
                <div className="container subpage-banner-container">
                    <div className="subpage-banner-info">
                        <span className="subpage-banner-badge">Sectors</span>
                        <h1 className="subpage-banner-title">Our Services</h1>
                    </div>
                </div>
            </div>

            <main className="services-blog-page" style={{ paddingTop: '0px' }}>
                <div className="services-blog-container" style={{ paddingTop: '40px' }}>
                    
                    {/* Tagline block */}
                    <div className="services-blog-header-bottom" style={{ marginBottom: '40px' }}>
                        <p className="services-blog-subtitle">
                            Specialized logistics and supply chain integrations designed for complex industrial sectors. We guarantee security, timing, and precision across every single delivery.
                        </p>
                        <button className="services-blog-view-all-btn" onClick={() => navigate('/contact-us')}>
                            Contact Us
                        </button>
                    </div>

                    {/* Featured Service */}
                    {featuredService && (
                        <article className="services-featured-post" onClick={() => navigate('/contact-us')}>
                            <div className="services-featured-left">
                                <div className="services-image-wrapper">
                                    <img src={featuredService.media_url} alt={featuredService.title} />
                                    
                                    {/* Hover overlay center plus circle */}
                                    <div className="services-plus-circle">
                                        <Plus size={28} />
                                    </div>
                                    
                                    {/* Corner Brackets */}
                                    <div className="services-bracket services-bracket-tl"></div>
                                    <div className="services-bracket services-bracket-tr"></div>
                                    <div className="services-bracket services-bracket-bl"></div>
                                    <div className="services-bracket services-bracket-br"></div>
                                </div>
                            </div>
                            
                            <div className="services-featured-right">
                                {featuredService.badge && (
                                    <span className="services-must-read-badge">{featuredService.badge}</span>
                                )}
                                <h2 className="services-featured-title">{featuredService.title}</h2>
                                {featuredService.description && (
                                    <p className="services-featured-desc">{featuredService.description}</p>
                                )}
                                
                                <div className="services-featured-footer">
                                    {featuredService.author && (
                                        <span className="services-featured-author">{featuredService.author}</span>
                                    )}
                                    <span 
                                        className="services-category-badge" 
                                        style={{ backgroundColor: featuredService.category_color }}
                                    >
                                        {featuredService.category}
                                    </span>
                                </div>
                            </div>
                        </article>
                    )}

                    {/* Standard Grid */}
                    <section className="services-blog-grid">
                        {standardServices.map((service) => (
                            <article className="services-grid-card" key={service.id} onClick={() => navigate('/contact-us')}>
                                <div className="services-image-wrapper">
                                    <img src={service.media_url} alt={service.title} />
                                    
                                    {/* Hover overlay center plus circle */}
                                    <div className="services-plus-circle">
                                        <Plus size={28} />
                                    </div>
                                    
                                    {/* Corner Brackets */}
                                    <div className="services-bracket services-bracket-tl"></div>
                                    <div className="services-bracket services-bracket-tr"></div>
                                    <div className="services-bracket services-bracket-bl"></div>
                                    <div className="services-bracket services-bracket-br"></div>
                                </div>
                                <div className="services-card-info">
                                    <h3 className="services-card-title">{service.title}</h3>
                                    <span 
                                        className="services-category-badge" 
                                        style={{ backgroundColor: service.category_color }}
                                    >
                                        {service.category}
                                    </span>
                                </div>
                            </article>
                        ))}
                    </section>

                </div>
            </main>
            <Footer />
        </>
    );
};

export default Services;

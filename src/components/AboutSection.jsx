import React from 'react';
import { Plus } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import './AboutSection.css';

const AboutSection = () => {
    const navigate = useNavigate();

    const conductList = [
        "Ethical conduct",
        "Quality compliance",
        "Legal & Statutory compliance",
        "Confidentiality",
        "Respect",
        "Positive attitude",
        "Integrity",
        "Transparency",
        "Sincerity",
        "Innovation"
    ];

    const objectivesList = [
        "Excellence in operations/services.",
        "Deliver as per expectation or beyond.",
        "Order servicing within 24 hours.",
        "Complaint/Query addressal on same working day.",
        "Claim settlement within 24 hours.",
        "Debtor ratio as per Principal's objectives.",
        "A Delighted Customer."
    ];

    return (
        <section className="about-blog-section">
            <div className="about-blog-container">
                
                {/* Header */}
                <header className="about-blog-header">
                    <span className="about-blog-badge">Heritage</span>
                    <h2 className="about-blog-title">Welcome to LLJK</h2>
                    
                    <div className="about-blog-header-bottom">
                        <p className="about-blog-subtitle">
                            Our humble beginning dates back to 1938, when our family chose jewellery as their first foray into business. Thereafter, in addition to growth in the family business, we diversified into Pharmaceuticals / FMCG and Telecommunication. We are among the oldest C & F Agents in Lucknow with our experience in supply chain management services extending to over 3 decades. We work in strict confidence and maintain full sanctity of business ethics with each of our Principals.
                        </p>
                        <button className="about-blog-view-all-btn" onClick={() => navigate('/contact-us')}>
                            Work With Us
                        </button>
                    </div>
                </header>

                {/* Featured Post (Our Vision & Goal) */}
                <article className="about-featured-post" onClick={() => navigate('/contact-us')}>
                    <div className="about-featured-left">
                        <div className="about-image-wrapper">
                            <img 
                                src="https://images.unsplash.com/photo-1524522173746-f628baad3644?q=80&w=800&auto=format&fit=crop" 
                                alt="LLJK Corporate Vision and Goals" 
                            />
                            
                            {/* Hover overlay center plus circle */}
                            <div className="about-plus-circle">
                                <Plus size={28} />
                            </div>
                            
                            {/* Corner Brackets */}
                            <div className="about-bracket about-bracket-tl"></div>
                            <div className="about-bracket about-bracket-tr"></div>
                            <div className="about-bracket about-bracket-bl"></div>
                            <div className="about-bracket about-bracket-br"></div>
                        </div>
                    </div>
                    
                    <div className="about-featured-right">
                        <span className="about-must-read-badge">Future &amp; Purpose</span>
                        <h2 className="about-featured-title">Our Vision &amp; Growth Goal</h2>
                        <div className="about-featured-desc" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                            <p style={{ margin: 0 }}>
                                <strong>• Channel Leadership:</strong> To be seen as an IDEAL channel partner by Principals &amp; customers.
                            </p>
                            <p style={{ margin: 0 }}>
                                <strong>• Logistic Value:</strong> To attain leadership position in the logistics industry by constantly innovating value propositions for customer delight through service, teamwork &amp; integrity.
                            </p>
                            <p style={{ margin: 0 }}>
                                <strong>• Global Inspiration:</strong> To build a unique supply chain solutions company drawing inspiration &amp; ideas from global supply chain companies.
                            </p>
                            <p style={{ margin: 0, marginTop: '8px', padding: '10px 14px', borderLeft: '3px solid var(--color-primary)', backgroundColor: '#f9f9f9', fontWeight: 600 }}>
                                <strong>Goal:</strong> To grow our business at 2 to 3 times GDP growth of India, through both organic &amp; inorganic processes.
                            </p>
                        </div>
                        
                        <div className="about-featured-footer">
                            <span className="about-featured-author">Corporate Strategy</span>
                            <span className="about-category-badge" style={{ backgroundColor: '#1a2b8c' }}>
                                Vision
                            </span>
                        </div>
                    </div>
                </article>

                {/* Code of Conduct and Objectives Grid */}
                <section className="about-blog-grid">
                    {/* Column 1: Code of Conduct */}
                    <div className="about-grid-card">
                        <h3 className="about-card-title">Code of Conduct</h3>
                        <ul className="about-list">
                            {conductList.map((item, idx) => (
                                <li key={idx}>{item}</li>
                            ))}
                        </ul>
                    </div>

                    {/* Column 2: Objectives */}
                    <div className="about-grid-card">
                        <h3 className="about-card-title">Our Objectives</h3>
                        <ul className="about-list">
                            {objectivesList.map((item, idx) => (
                                <li key={idx}>{item}</li>
                            ))}
                        </ul>
                    </div>
                </section>

            </div>
        </section>
    );
};

export default AboutSection;

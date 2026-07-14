import React from 'react';
import { AnimateOnScroll } from '../hooks/useIntersectionObserver';
import './FeaturedInsights.css';

// Reusable Sub-Component for individual grid items
const InsightCard = ({
    category,
    title,
    image,
    themeClass,
    accentClass,
    sizeClass
}) => {
    return (
        <a href="#" className={`insight-card ${sizeClass} ${themeClass}`}>
            {image && (
                <div className="insight-image-wrapper">
                    <img src={image} alt={title} className="insight-image" />
                </div>
            )}
            <div className="insight-content">
                <div className="insight-category-wrapper">
                    <div className={`insight-accent-line ${accentClass}`}></div>
                    <span className="insight-category">{category}</span>
                </div>
                <h3 className="insight-title">{title}</h3>
            </div>
        </a>
    );
};

const FeaturedInsights = () => {
    // Hardcoding the exact dataset mapped to the layout blocks in the screenshot
    return (
        <section className="insights-section" id="insights">
            <div className="container">
                <AnimateOnScroll animation="fade-up">
                    <h2 className="insights-header">Featured insights</h2>
                </AnimateOnScroll>

                <div className="insights-grid">

                    {/* Column 1: Left (Largest, Span 2 structurally defined in CSS but it's flexed by fr) */}
                    <AnimateOnScroll animation="fade-up" delay={0} className="insights-col">
                        <InsightCard
                            category="PERSPECTIVE"
                            title="Leveraging warehouse automation and AMRs to accelerate logistics throughput"
                            image="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=800&auto=format&fit=crop"
                            themeClass="theme-magenta"
                            accentClass="accent-magenta"
                            sizeClass="card-large"
                        />
                    </AnimateOnScroll>
 
                    {/* Column 2: Middle (Two medium cards stacked) */}
                    <AnimateOnScroll animation="fade-up" delay={200} className="insights-col">
                        <InsightCard
                            category="PERSPECTIVE"
                            title="Intermodal freight strategies: optimizing ocean, rail, and trucking connections"
                            image="https://images.unsplash.com/photo-1584466977773-e625c37cdd50?q=80&w=800&auto=format&fit=crop"
                            themeClass="theme-grey"
                            accentClass="accent-magenta"
                            sizeClass="card-medium"
                        />
                        <InsightCard
                            category="PERSPECTIVE"
                            title="Zero emission cargo: the path to net-zero logistics corridors by 2030"
                            image="https://images.unsplash.com/photo-1466611653911-95081537e5b7?q=80&w=800&auto=format&fit=crop"
                            themeClass="theme-magenta"
                            accentClass="accent-magenta"
                            sizeClass="card-medium"
                        />
                    </AnimateOnScroll>
 
                    {/* Column 3: Right (Three small text-only cards stacked) */}
                    <AnimateOnScroll animation="fade-up" delay={400} className="insights-col">
                        <InsightCard
                            category="NEWS"
                            title="LLJK Logistics appoints new Managing Director for European Freight Lanes"
                            image={null}
                            themeClass="theme-teal"
                            accentClass="accent-teal"
                            sizeClass="card-small"
                        />
                        <InsightCard
                            category="NEWS"
                            title="LLJK Group announces addition of 500 electric vehicles to urban fleet"
                            image={null}
                            themeClass="theme-teal"
                            accentClass="accent-teal"
                            sizeClass="card-small"
                        />
                        <InsightCard
                            category="NEWS"
                            title="LLJK Logistics expands warehousing capacity with three new automated hubs"
                            image={null}
                            themeClass="theme-teal"
                            accentClass="accent-teal"
                            sizeClass="card-small"
                        />
                        <InsightCard
                            category="NEWS"
                            title="LLJK Group launches GDP-compliant pharma transit corridor in Asia Pacific"
                            image={null}
                            themeClass="theme-teal"
                            accentClass="accent-teal"
                            sizeClass="card-small"
                        />
                    </AnimateOnScroll>

                </div>
            </div>
        </section>
    );
};

export default FeaturedInsights;

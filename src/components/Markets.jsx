import React from 'react';
import { useNavigate } from 'react-router-dom';
import { AnimateOnScroll } from '../hooks/useIntersectionObserver';
import './Markets.css';

const MarketCard = ({ title, image, route, delay }) => {
    const navigate = useNavigate();
    return (
        <AnimateOnScroll animation="fade-up" delay={delay}>
            <a href="#" className="market-card" onClick={(e) => {
                e.preventDefault();
                navigate(route);
                window.scrollTo(0, 0);
            }}>
                <div className="market-image-wrapper">
                    <img src={image} alt={title} className="market-image" />
                </div>
                <div className="market-content">
                    <div className="market-accent-line"></div>
                    <h3 className="market-title">{title}</h3>
                </div>
            </a>
        </AnimateOnScroll>
    );
};

const Markets = () => {
    const marketsData = [
        {
            title: "Last-Mile Delivery",
            image: "https://images.unsplash.com/photo-1527018601619-a508a2be00cd?q=80&w=800&auto=format&fit=crop",
            route: "/services"
        },
        {
            title: "Defense Logistics",
            image: "https://images.unsplash.com/photo-1579710039814-2fa3972635cc?q=80&w=800&auto=format&fit=crop",
            route: "/services"
        },
        {
            title: "Healthcare Logistics",
            image: "https://images.unsplash.com/photo-1530026405186-ed1ea0ac7a63?q=80&w=800&auto=format&fit=crop",
            route: "/services"
        },
        {
            title: "Intermodal Freight",
            image: "https://images.unsplash.com/photo-1584466977773-e625c37cdd50?q=80&w=800&auto=format&fit=crop",
            route: "/services"
        },
        {
            title: "Resilient Supply Chains",
            image: "https://images.unsplash.com/photo-1524522173746-f628baad3644?q=80&w=800&auto=format&fit=crop",
            route: "/services"
        },
        {
            title: "Industrial Logistics",
            image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=800&auto=format&fit=crop",
            route: "/services"
        }
    ];

    return (
        <section className="markets-section" id="markets">
            <div className="container">
                <div className="markets-grid">
                    {marketsData.map((market, index) => (
                        <MarketCard
                            key={market.title}
                            title={market.title}
                            image={market.image}
                            route={market.route}
                            delay={index * 100} // Stagger the fade-in animations
                        />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Markets;

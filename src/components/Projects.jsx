import React, { useState } from 'react';
import { AnimateOnScroll } from '../hooks/useIntersectionObserver';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import './Projects.css';

const Projects = () => {
    // Wiring up the 6 local "project" images provided in the public folder
    const projectsData = [
        {
            image: "https://images.unsplash.com/photo-1578575437130-527eed3abbec?q=80&w=800&auto=format&fit=crop",
            subtitle: "Singapore Air Cargo Integration",
            title: "Next-gen air hubs integration"
        },
        {
            image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=800&auto=format&fit=crop",
            subtitle: "Rotterdam Super-Hub",
            title: "Automated retail fulfillment sorting"
        },
        {
            image: "https://images.unsplash.com/photo-1530026405186-ed1ea0ac7a63?q=80&w=800&auto=format&fit=crop",
            subtitle: "Global Vaccine Supply Chain",
            title: "Ensuring cold chain medical deliveries"
        },
        {
            image: "https://images.unsplash.com/photo-1584466977773-e625c37cdd50?q=80&w=800&auto=format&fit=crop",
            subtitle: "European Freight Rail Corridor",
            title: "Scaling intermodal container lanes"
        },
        {
            image: "https://images.unsplash.com/photo-1494412574643-ff11b0a5c1c3?q=80&w=800&auto=format&fit=crop",
            subtitle: "Rotterdam Automated Gateway",
            title: "Automating cargo shipping docks"
        },
        {
            image: "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?q=80&w=800&auto=format&fit=crop",
            subtitle: "London Urban EV Depot",
            title: "Zero emission parcel routing"
        }
    ];

    const [currentIndex, setCurrentIndex] = useState(0);

    const handlePrevious = () => {
        setCurrentIndex((prevIndex) =>
            prevIndex === 0 ? projectsData.length - 1 : prevIndex - 1
        );
    };

    const handleNext = () => {
        setCurrentIndex((prevIndex) =>
            prevIndex === projectsData.length - 1 ? 0 : prevIndex + 1
        );
    };

    const goToSlide = (index) => {
        setCurrentIndex(index);
    };

    const currentProject = projectsData[currentIndex];

    return (
        <section className="projects-section" id="projects">
            <div className="container projects-header-container">
                <AnimateOnScroll animation="fade-up">
                    <h2 className="projects-title">Projects</h2>
                </AnimateOnScroll>
            </div>

            <div className="projects-slider-container">
                <AnimateOnScroll animation="fade-up" delay={200}>
                    {/* The Active Slide Image */}
                    <div className="project-slide">
                        <img
                            src={currentProject.image}
                            alt={currentProject.title}
                            className="project-slide-image"
                            key={currentProject.image} // Force re-render for fading if needed
                        />

                        {/* Overlapping Info Card positioned bottom right */}
                        <div className="project-info-card">
                            <div className="project-accent-line"></div>
                            <span className="project-category">PROJECT</span>
                            <span className="project-subtitle">{currentProject.subtitle}</span>
                            <h3 className="project-main-title">{currentProject.title}</h3>
                        </div>
                    </div>

                    {/* Navigation Controls below the slide */}
                    <div className="projects-nav-controls">
                        <button className="nav-arrow" onClick={handlePrevious} aria-label="Previous Project">
                            <ArrowLeft size={28} strokeWidth={1.5} />
                        </button>

                        <div className="nav-dots">
                            {projectsData.map((_, index) => (
                                <button
                                    key={index}
                                    className={`nav-dot ${index === currentIndex ? 'active' : ''}`}
                                    onClick={() => goToSlide(index)}
                                    aria-label={`Go to slide ${index + 1}`}
                                />
                            ))}
                        </div>

                        <button className="nav-arrow" onClick={handleNext} aria-label="Next Project">
                            <ArrowRight size={28} strokeWidth={1.5} />
                        </button>
                    </div>
                </AnimateOnScroll>
            </div>
        </section>
    );
};

export default Projects;

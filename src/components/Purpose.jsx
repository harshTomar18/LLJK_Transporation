import React, { useState } from 'react';
import { AnimateOnScroll } from '../hooks/useIntersectionObserver';
import { Pause, Play } from 'lucide-react';
import './Purpose.css';

const Purpose = () => {
    const [isPlaying, setIsPlaying] = useState(true);

    const togglePlay = () => {
        const video = document.getElementById('purpose-video');
        if (video) {
            if (isPlaying) video.pause();
            else video.play();
            setIsPlaying(!isPlaying);
        }
    };

    return (
        <section className="purpose-section" id="purpose">
            <div className="container">
                {/* Centered Large Header */}
                <div className="purpose-header-container">
                    <AnimateOnScroll animation="fade-up">
                        <h2 className="purpose-main-heading">
                            We are logistics<br />
                            partners and<br />
                            supply chain experts
                        </h2>
                    </AnimateOnScroll>
                </div>

                {/* Content Grid */}
                <div className="purpose-content-grid">
                    {/* Left: Video Player */}
                    <AnimateOnScroll animation="slide-right">
                        <div className="purpose-video-wrapper">
                            <video
                                id="purpose-video"
                                className="purpose-video"
                                autoPlay
                                muted
                                loop
                                playsInline
                            >
                                <source src="/heroVideo.mp4" type="video/mp4" />
                            </video>

                            <div className="purpose-play-button" onClick={togglePlay}>
                                {isPlaying ? <Pause size={16} /> : <Play size={16} />}
                            </div>
                        </div>
                    </AnimateOnScroll>

                    {/* Right: Teal Accent & Text */}
                    <AnimateOnScroll animation="fade-up" delay={200}>
                        <div className="purpose-text-container">
                            <div className="purpose-teal-line"></div>
                            <h3 className="purpose-sub-heading">
                                Our purpose: to<br />
                                redefine the<br />
                                efficiency of<br />
                                global trade
                            </h3>
                        </div>
                    </AnimateOnScroll>
                </div>
            </div>
        </section>
    );
};

export default Purpose;

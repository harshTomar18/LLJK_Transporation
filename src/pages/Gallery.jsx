import React, { useState, useEffect } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { Plus } from 'lucide-react';
import { supabase } from '../supabaseClient';
import './Gallery.css';

const MOCK_POSTS = [
    {
        id: 1,
        type: 'featured',
        badge: 'Must Read',
        title: 'Full-Frame vs. Crop Sensor: Which for Photography?',
        description: 'An honest look at the real-world differences between these camera systems to help you choose what\'s actually right for your photography needs.',
        author: 'By August Renner (c)',
        category: 'Gear',
        category_color: '#7d1a4a',
        media_url: 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260507_155500_808e6fdd-761f-4acd-b3be-cb7e6e700def.mp4',
        display_order: 1
    },
    {
        id: 2,
        type: 'standard',
        badge: null,
        title: 'Finding Natural Light in Unexpected Places',
        description: null,
        author: null,
        category: 'Lighting',
        category_color: '#2c4c34',
        media_url: 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260506_030111_a9e15665-d379-4a7f-8116-695bbe452ad1.mp4',
        display_order: 2
    },
    {
        id: 3,
        type: 'standard',
        badge: null,
        title: 'My Approach to Editing: Creating a Consistent Photography Style',
        description: null,
        author: null,
        category: 'Editing',
        category_color: '#a63e2d',
        media_url: 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260508_064122_c4750c0e-7476-4b44-94a2-a85a65c63bf2.mp4',
        display_order: 3
    },
    {
        id: 4,
        type: 'standard',
        badge: null,
        title: 'Pricing Your Photography: Strategies That Work',
        description: null,
        author: null,
        category: 'Business',
        category_color: '#1a2b8c',
        media_url: 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260507_154232_f8809bd2-a6c3-4a38-908d-2005e5b3cb3e.mp4',
        display_order: 4
    }
];

const Gallery = () => {
    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchPosts = async () => {
            try {
                if (supabase) {
                    const { data, error } = await supabase
                        .from('blog_posts')
                        .select('*')
                        .order('display_order', { ascending: true });
                    
                    if (error) throw error;
                    if (data && data.length > 0) {
                        setPosts(data);
                        setLoading(false);
                        return;
                    }
                }
            } catch (err) {
                console.warn('Supabase fetch failed, falling back to mock data:', err);
            }
            // Fallback to local mock data if Supabase isn't configured or returns empty
            setPosts(MOCK_POSTS);
            setLoading(false);
        };

        fetchPosts();
    }, []);

    if (loading) {
        return (
            <>
                <Header />
                <main className="lens-blog-page" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <div style={{ fontSize: '18px', fontWeight: 600, color: '#666666' }}>Loading photography journey...</div>
                </main>
                <Footer />
            </>
        );
    }

    const featuredPost = posts.find(p => p.type === 'featured') || posts[0];
    const standardPosts = posts.filter(p => p.id !== featuredPost?.id);

    return (
        <>
            <Header />
            <div className="subpage-banner" style={{ backgroundImage: `url('https://images.unsplash.com/photo-1574269909862-7e1d70bb8078?q=80&w=1600&auto=format&fit=crop')` }}>
                <div className="subpage-banner-overlay"></div>
                <div className="container subpage-banner-container">
                    <div className="subpage-banner-info">
                        <span className="subpage-banner-badge">Blog</span>
                        <h1 className="subpage-banner-title">Behind the Lens</h1>
                    </div>
                </div>
            </div>

            <main className="lens-blog-page" style={{ paddingTop: '0px' }}>
                <div className="lens-blog-container" style={{ paddingTop: '40px' }}>
                    
                    {/* Tagline block */}
                    <div className="lens-blog-header-bottom" style={{ marginBottom: '40px' }}>
                        <p className="lens-blog-subtitle">
                            Thoughts, insights, and stories from my photography journey. Take a peek into my creative process and recent projects.
                        </p>
                        <button className="lens-blog-view-all-btn">
                            View all posts
                        </button>
                    </div>

                    {/* Featured Post */}
                    {featuredPost && (
                        <article className="lens-featured-post">
                            <div className="lens-featured-left">
                                <div className="lens-video-wrapper">
                                    <video src={featuredPost.media_url} autoPlay loop muted playsInline />
                                    
                                    {/* Hover overlay center plus circle */}
                                    <div className="lens-plus-circle">
                                        <Plus size={28} />
                                    </div>
                                    
                                    {/* Corner Brackets */}
                                    <div className="lens-bracket lens-bracket-tl"></div>
                                    <div className="lens-bracket lens-bracket-tr"></div>
                                    <div className="lens-bracket lens-bracket-bl"></div>
                                    <div className="lens-bracket lens-bracket-br"></div>
                                </div>
                            </div>
                            
                            <div className="lens-featured-right">
                                {featuredPost.badge && (
                                    <span className="lens-must-read-badge">{featuredPost.badge}</span>
                                )}
                                <h2 className="lens-featured-title">{featuredPost.title}</h2>
                                {featuredPost.description && (
                                    <p className="lens-featured-desc">{featuredPost.description}</p>
                                )}
                                
                                <div className="lens-featured-footer">
                                    {featuredPost.author && (
                                        <span className="lens-featured-author">{featuredPost.author}</span>
                                    )}
                                    <span 
                                        className="lens-category-badge" 
                                        style={{ backgroundColor: featuredPost.category_color }}
                                    >
                                        {featuredPost.category}
                                    </span>
                                </div>
                            </div>
                        </article>
                    )}

                    {/* Standard Grid */}
                    <section className="lens-blog-grid">
                        {standardPosts.map((post) => (
                            <article className="lens-grid-card" key={post.id}>
                                <div className="lens-video-wrapper">
                                    <video src={post.media_url} autoPlay loop muted playsInline />
                                    
                                    {/* Hover overlay center plus circle */}
                                    <div className="lens-plus-circle">
                                        <Plus size={28} />
                                    </div>
                                    
                                    {/* Corner Brackets */}
                                    <div className="lens-bracket lens-bracket-tl"></div>
                                    <div className="lens-bracket lens-bracket-tr"></div>
                                    <div className="lens-bracket lens-bracket-bl"></div>
                                    <div className="lens-bracket lens-bracket-br"></div>
                                </div>
                                <div className="lens-card-info">
                                    <h3 className="lens-card-title">{post.title}</h3>
                                    <span 
                                        className="lens-category-badge" 
                                        style={{ backgroundColor: post.category_color }}
                                    >
                                        {post.category}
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

export default Gallery;

import React, { useState } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import './ContactUs.css';

const ContactUs = () => {
    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        email: '',
        company: '',
        enquiryType: '',
        message: ''
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prevState => ({
            ...prevState,
            [name]: value
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log('Logistics enquiry submitted:', formData);
        alert('Thank you for contacting LLJK Logistics. Our shipping team will review your details and respond shortly.');
        setFormData({
            firstName: '',
            lastName: '',
            email: '',
            company: '',
            enquiryType: '',
            message: ''
        });
    };

    return (
        <>
            <Header />
            <div className="subpage-banner" style={{ backgroundImage: `url('https://images.unsplash.com/photo-1574269909862-7e1d70bb8078?q=80&w=1600&auto=format&fit=crop')` }}>
                <div className="subpage-banner-overlay"></div>
                <div className="container subpage-banner-container">
                    <div className="subpage-banner-info">
                        <span className="subpage-banner-badge">Support</span>
                        <h1 className="subpage-banner-title">Contact Us</h1>
                    </div>
                </div>
            </div>

            <main className="contact-blog-page" style={{ paddingTop: '0px' }}>
                <div className="contact-blog-container" style={{ paddingTop: '40px' }}>
                    
                    {/* Tagline block */}
                    <div className="contact-blog-header-bottom" style={{ marginBottom: '40px' }}>
                        <p className="contact-blog-subtitle">
                            Get in touch with our global shipping, warehousing, and logistics teams. Our operations are active round-the-clock.
                        </p>
                    </div>

                    {/* Featured Contact Info split-card */}
                    <article className="contact-featured-post">
                        <div className="contact-featured-left">
                            <img 
                                src="https://images.unsplash.com/photo-1521791136368-1a9b8275f340?q=80&w=800&auto=format&fit=crop" 
                                alt="LLJK Logistics Customer Support" 
                            />
                        </div>
                        <div className="contact-featured-right">
                            <h2 className="contact-info-title">Quick Operations Contact</h2>
                            
                            <div className="contact-info-block">
                                <div className="contact-info-item">
                                    <span className="contact-info-label">Phone Support</span>
                                    <span className="contact-info-val">+92 8208 383 727</span>
                                </div>
                                <div className="contact-info-item">
                                    <span className="contact-info-label">Email Support</span>
                                    <span className="contact-info-val">info@transhub.com</span>
                                </div>
                                <div className="contact-info-item">
                                    <span className="contact-info-label">Lucknow Hubs</span>
                                    <p className="contact-info-desc" style={{ margin: 0, fontWeight: 600 }}>
                                        • Havelock Road<br />
                                        • Kanpur Road<br />
                                        • Transportnagar
                                    </p>
                                </div>
                            </div>
                        </div>
                    </article>

                    {/* Contact Form Section */}
                    <section className="contact-form-section">
                        <h3>Send our cargo team a message</h3>
                        <form className="contact-form" onSubmit={handleSubmit}>
                            <div className="form-row">
                                <div className="form-group">
                                    <label htmlFor="firstName" className="form-label">First name *</label>
                                    <input
                                        type="text"
                                        id="firstName"
                                        name="firstName"
                                        className="form-input"
                                        value={formData.firstName}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>
                                <div className="form-group">
                                    <label htmlFor="lastName" className="form-label">Last name *</label>
                                    <input
                                        type="text"
                                        id="lastName"
                                        name="lastName"
                                        className="form-input"
                                        value={formData.lastName}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>
                            </div>

                            <div className="form-row">
                                <div className="form-group">
                                    <label htmlFor="email" className="form-label">Email address *</label>
                                    <input
                                        type="email"
                                        id="email"
                                        name="email"
                                        className="form-input"
                                        value={formData.email}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>
                                <div className="form-group">
                                    <label htmlFor="company" className="form-label">Company / Shippers name</label>
                                    <input
                                        type="text"
                                        id="company"
                                        name="company"
                                        className="form-input"
                                        value={formData.company}
                                        onChange={handleChange}
                                    />
                                </div>
                            </div>

                            <div className="form-group">
                                <label htmlFor="enquiryType" className="form-label">Nature of logistics enquiry *</label>
                                <select
                                    id="enquiryType"
                                    name="enquiryType"
                                    className="form-select"
                                    value={formData.enquiryType}
                                    onChange={handleChange}
                                    required
                                >
                                    <option value="" disabled>Please select...</option>
                                    <option value="freight-quote">Request a Freight Quote</option>
                                    <option value="warehouse-solutions">Warehouse & Fulfillment Solutions</option>
                                    <option value="careers">Careers & Driver Training</option>
                                    <option value="general">General Cargo Enquiry</option>
                                </select>
                            </div>

                            <div className="form-group">
                                <label htmlFor="message" className="form-label">Details of your shipment *</label>
                                <textarea
                                    id="message"
                                    name="message"
                                    className="form-textarea"
                                    placeholder="Please include cargo weight, size, origin, and destination if requesting a quote."
                                    value={formData.message}
                                    onChange={handleChange}
                                    required
                                ></textarea>
                            </div>

                            <button type="submit" className="form-submit-btn">Submit Cargo Request</button>
                        </form>
                    </section>

                </div>
            </main>
            <Footer />
        </>
    );
};

export default ContactUs;

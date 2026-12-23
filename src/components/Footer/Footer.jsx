import { useState } from 'react';
import { Link } from 'react-router-dom';
import { FaMapMarkerAlt, FaClock, FaPhoneAlt, FaEnvelope, FaWhatsapp, FaInstagram, FaChevronDown, FaChevronUp } from 'react-icons/fa';
import './Footer.css';

const Footer = () => {
    const [servicesExpanded, setServicesExpanded] = useState(false);

    return (
        <>
        <footer className="footer">
            <div className="container">
                <div className="footer-top">
                    <div className="footer-brand">
                        <Link to="/" className="logo">
                            <img src="/assets/hussain-ahmad-logo-transparent.webp" alt="Hussain Ahmad Technical Services LLC (HATS)" className="footer-logo-img" />
                        </Link>
                        <p>Hussain Ahmad Technical Services LLC (HATS) provides technical and maintenance solutions for residential and commercial clients in Dubai. Established in 2015.</p>
                    </div>

                    <div className="footer-top-grid">
                        <div className="footer-col">
                            <h4>Quick Links</h4>
                            <ul>
                                <li><Link to="/">Home</Link></li>
                                <li><Link to="/products">Service Details</Link></li>
                                <li><a href="/#services">Services</a></li>
                                <li><a href="/#about">About Us</a></li>
                                <li><a href="/#contact">Contact</a></li>
                            </ul>
                        </div>

                        <div className="footer-col">
                            <h4>Services</h4>
                            <ul>
                                <li><Link to="/products">Plaster Works</Link></li>
                                <li><Link to="/products">Carpentry &amp; Wood Flooring</Link></li>
                                <li><Link to="/products">Air-Conditioning &amp; Ventilation</Link></li>
                                <li><Link to="/products">Electromechanical Installation &amp; Maintenance</Link></li>
                                <li><Link to="/products">Engraving &amp; Ornamentation</Link></li>
                            </ul>

                            {/* Collapsible extra services */}
                            <div className={`services-extra ${servicesExpanded ? 'services-extra--open' : ''}`}>
                                <ul>
                                    <li><Link to="/products">Floor &amp; Wall Tiling</Link></li>
                                    <li><Link to="/products">Painting Contracting</Link></li>
                                    <li><Link to="/products">Plumbing &amp; Sanitary Installation</Link></li>
                                    <li><Link to="/products">False Ceilings &amp; Light Partitions</Link></li>
                                    <li><Link to="/products">Annual Maintenance Contract (AMC)</Link></li>
                                </ul>
                            </div>

                            <button
                                className="services-toggle"
                                onClick={() => setServicesExpanded(prev => !prev)}
                                aria-label={servicesExpanded ? 'Show fewer services' : 'Show more services'}
                            >
                                {servicesExpanded ? <FaChevronUp size={11} /> : <FaChevronDown size={11} />}
                            </button>
                        </div>

                        <div className="footer-col">
                            <h4>Contact, Location &amp; Hours</h4>
                            <ul>
                                <li><a href="tel:+971509711226"><FaPhoneAlt size={14} /> 00971509711226</a></li>
                                <li><a href="mailto:hussainahmadtechnicalservices@gmail.com"><FaEnvelope size={14} /> hussainahmadtechnicalservices@gmail.com</a></li>
                                <li><a href="https://share.google/EpMu3nl8CCrkQkOtw">https://share.google/EpMu3nl8CCrkQkOtw</a></li>
                                <li><span><FaMapMarkerAlt size={14} /> Dubai, United Arab Emirates</span></li>
                                <li><span><FaClock size={14} /> Weekdays: 8:00 AM – 5:30 PM</span></li>
                                <li><span>Residential &amp; commercial projects</span></li>
                            </ul>
                        </div>
                    </div>
                </div>

                <div className="footer-bottom">
                    <Link to="/" className="footer-bottom-logo-link" aria-label="Hussain Ahmad Technical Services home">
                        <img src="/assets/hats-footer-logo-transparent.png" alt="Hussain Ahmad Technical Services" className="footer-logo-img footer-bottom-logo" />
                    </Link>
                    <div className="footer-copyright">
                        <p>&copy; Hussain Ahmad Technical Services LLC (HATS). All rights reserved.</p>
                        <p className="developer-credit">
                            Established in 2015 · Dubai, United Arab Emirates
                        </p>
                    </div>
                    <div className="social-links footer-contact-summary" aria-label="Business details">
                        <span><FaMapMarkerAlt size={15} /> Dubai, United Arab Emirates</span>
                        <span><FaClock size={15} /> Weekdays, 8:00 AM – 5:30 PM</span>
                    </div>
                    <a
                        className="social-link"
                        href="https://www.instagram.com/hussainahmadtechnicalservices?knvt=MzgzNXd4YjJpNGky"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="Visit Hussain Ahmad Technical Services on Instagram"
                        title="Instagram"
                    >
                        <FaInstagram aria-hidden="true" focusable="false" />
                    </a>
                </div>
            </div>
        </footer>
        <div className="floating-socials" role="group" aria-label="Contact us on social media">
            <a
                className="floating-social-link floating-instagram"
                href="https://www.instagram.com/hussainahmadtechnicalservices?knvt=MzgzNXd4YjJpNGky"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit Hussain Ahmad Technical Services on Instagram"
                title="Instagram"
            >
                <FaInstagram aria-hidden="true" focusable="false" />
            </a>
            <a
                className="floating-social-link floating-whatsapp"
                href="https://wa.me/971509711226"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat with us on WhatsApp"
                title="Chat with us on WhatsApp"
            >
                <FaWhatsapp aria-hidden="true" focusable="false" />
            </a>
        </div>
        </>
    );
};

export default Footer;

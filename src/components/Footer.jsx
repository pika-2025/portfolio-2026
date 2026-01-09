import { NavLink } from 'react-router-dom';
import { motion } from 'framer-motion';
import './Footer.css';

const links = [
    { path: '/about', label: 'About' },
    { path: '/projects', label: 'Projects' },
    { path: '/contact', label: 'Contact' },
];

const socials = [
    { name: 'GitHub', url: 'https://github.com', icon: 'GH' },
    { name: 'LinkedIn', url: 'https://linkedin.com', icon: 'LI' },
    { name: 'Twitter', url: 'https://twitter.com', icon: 'TW' },
];

export default function Footer() {
    const year = new Date().getFullYear();

    return (
        <footer className="footer">
            <div className="footer-inner">
                <div className="footer-top">
                    <motion.div
                        className="footer-cta"
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <span className="label">Available for work</span>
                        <h2 className="cta-title">
                            Let's create something<br />
                            <span className="gradient-text">extraordinary</span> together.
                        </h2>
                        <NavLink to="/contact" className="btn btn-primary hoverable">
                            Start a Project →
                        </NavLink>
                    </motion.div>

                    <div className="footer-links-grid">
                        <div className="footer-col">
                            <h4 className="footer-heading">Navigation</h4>
                            <nav className="footer-nav">
                                {links.map((link) => (
                                    <NavLink key={link.path} to={link.path} className="footer-link hoverable">
                                        {link.label}
                                    </NavLink>
                                ))}
                            </nav>
                        </div>

                        <div className="footer-col">
                            <h4 className="footer-heading">Connect</h4>
                            <div className="social-grid">
                                {socials.map((s) => (
                                    <a
                                        key={s.name}
                                        href={s.url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="social-btn hoverable"
                                    >
                                        {s.icon}
                                    </a>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>

                <div className="footer-bottom">
                    <div className="footer-brand">
                        <span className="brand-logo">[PK]</span>
                    </div>
                    <div className="footer-meta">
                        <span>© {year}</span>
                        <span className="divider">•</span>
                        <span>Built with React</span>
                    </div>
                </div>
            </div>
            <div className="footer-glow" />
        </footer>
    );
}

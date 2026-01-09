import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import './Navbar.css';

const navItems = [
    { path: '/', label: 'Home', num: '01' },
    { path: '/about', label: 'About', num: '02' },
    { path: '/skills', label: 'Skills', num: '03' },
    { path: '/projects', label: 'Projects', num: '04' },
    { path: '/certifications', label: 'Certs', num: '05' },
    { path: '/contact', label: 'Contact', num: '06' },
];

export default function Navbar() {
    const [mobileOpen, setMobileOpen] = useState(false);

    return (
        <>
            <motion.nav
                className="navbar"
                initial={{ y: -100 }}
                animate={{ y: 0 }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            >
                <div className="nav-inner">
                    <NavLink to="/" className="nav-logo hoverable">
                        <span className="bracket">[</span>
                        PK
                        <span className="bracket">]</span>
                    </NavLink>

                    <div className="nav-links">
                        {navItems.map((item) => (
                            <NavLink
                                key={item.path}
                                to={item.path}
                                className={({ isActive }) => `nav-link hoverable ${isActive ? 'active' : ''}`}
                            >
                                <span className="nav-num">{item.num}</span>
                                <span className="nav-label">{item.label}</span>
                            </NavLink>
                        ))}
                    </div>

                    <NavLink to="/contact" className="btn btn-primary nav-cta hoverable">
                        Let's Talk
                    </NavLink>

                    <button
                        className={`menu-toggle ${mobileOpen ? 'open' : ''}`}
                        onClick={() => setMobileOpen(!mobileOpen)}
                        aria-label="Toggle menu"
                    >
                        <span></span>
                        <span></span>
                        <span></span>
                    </button>
                </div>
            </motion.nav>

            {/* Mobile Menu */}
            <AnimatePresence>
                {mobileOpen && (
                    <motion.div
                        className="mobile-menu"
                        initial={{ clipPath: 'circle(0% at calc(100% - 40px) 40px)' }}
                        animate={{ clipPath: 'circle(150% at calc(100% - 40px) 40px)' }}
                        exit={{ clipPath: 'circle(0% at calc(100% - 40px) 40px)' }}
                        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                    >
                        <div className="mobile-menu-content">
                            {navItems.map((item, i) => (
                                <motion.div
                                    key={item.path}
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: 0.1 + i * 0.05 }}
                                >
                                    <NavLink
                                        to={item.path}
                                        className="mobile-link"
                                        onClick={() => setMobileOpen(false)}
                                    >
                                        <span className="mobile-num">{item.num}</span>
                                        <span className="mobile-label">{item.label}</span>
                                    </NavLink>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}

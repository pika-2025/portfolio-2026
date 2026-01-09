import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import PageWrapper from '../components/PageWrapper';
import './Home.css';

const sections = [
    { path: '/about', title: 'About', desc: 'Who I am', icon: '◉', num: '01' },
    { path: '/skills', title: 'Skills', desc: 'What I do', icon: '◈', num: '02' },
    { path: '/projects', title: 'Projects', desc: 'What I built', icon: '◆', num: '03' },
    { path: '/certifications', title: 'Certs', desc: 'Achievements', icon: '★', num: '04' },
    { path: '/contact', title: 'Contact', desc: 'Let\'s talk', icon: '◎', num: '05' },
];

const stats = [
    { value: '3+', label: 'Years Experience' },
    { value: '25+', label: 'Projects Done' },
    { value: '15+', label: 'Happy Clients' },
];

export default function Home() {
    const heroRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: heroRef,
        offset: ['start start', 'end start'],
    });

    const y = useTransform(scrollYProgress, [0, 1], [0, 200]);
    const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

    return (
        <PageWrapper className="home-page">
            {/* Hero Section */}
            <section className="hero" ref={heroRef}>
                <div className="hero-bg">
                    <div className="grid-pattern" />
                    <div className="glow glow-1" />
                    <div className="glow glow-2" />
                    <div className="floating-shapes">
                        <motion.div
                            className="shape shape-1"
                            animate={{ y: [0, -20, 0], rotate: [0, 5, 0] }}
                            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
                        />
                        <motion.div
                            className="shape shape-2"
                            animate={{ y: [0, 20, 0], rotate: [0, -5, 0] }}
                            transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
                        />
                        <motion.div
                            className="shape shape-3"
                            animate={{ y: [0, -15, 0], x: [0, 10, 0] }}
                            transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
                        />
                    </div>
                </div>

                <motion.div className="hero-content container" style={{ y, opacity }}>
                    <motion.div
                        className="hero-intro"
                        initial={{ opacity: 0, y: 40 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                    >
                        <span className="label">
                            <span className="status-dot" />
                            Available for work
                        </span>
                    </motion.div>

                    <motion.h1
                        className="hero-title"
                        initial={{ opacity: 0, y: 40 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.3 }}
                    >
                        <span className="title-line">Creative</span>
                        <span className="title-line">
                            <span className="gradient-text">Developer</span>
                            <span className="title-accent">&</span>
                        </span>
                        <span className="title-line">Designer</span>
                    </motion.h1>

                    <motion.p
                        className="hero-subtitle"
                        initial={{ opacity: 0, y: 40 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.4 }}
                    >
                        I craft digital experiences that blend aesthetics with functionality.
                    </motion.p>

                    <motion.div
                        className="hero-actions"
                        initial={{ opacity: 0, y: 40 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.5 }}
                    >
                        <Link to="/projects" className="btn btn-primary hoverable">
                            View My Work
                        </Link>
                        <Link to="/about" className="btn btn-outline hoverable">
                            Learn About Me
                        </Link>
                    </motion.div>

                    <motion.div
                        className="hero-stats"
                        initial={{ opacity: 0, y: 40 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.6 }}
                    >
                        {stats.map((stat, i) => (
                            <div key={i} className="stat">
                                <span className="stat-value">{stat.value}</span>
                                <span className="stat-label">{stat.label}</span>
                            </div>
                        ))}
                    </motion.div>
                </motion.div>

                <motion.div
                    className="scroll-indicator"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1.5 }}
                >
                    <span className="scroll-text">Scroll</span>
                    <div className="scroll-line">
                        <motion.div
                            className="scroll-dot"
                            animate={{ y: [0, 20, 0] }}
                            transition={{ duration: 1.5, repeat: Infinity }}
                        />
                    </div>
                </motion.div>
            </section>

            {/* Quick Navigation */}
            <section className="section nav-section">
                <div className="container">
                    <div className="section-header">
                        <span className="label">Explore</span>
                        <h2>Quick Navigation</h2>
                    </div>

                    <div className="nav-grid">
                        {sections.map((item, i) => (
                            <motion.div
                                key={item.path}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1 }}
                            >
                                <Link to={item.path} className="nav-card hoverable">
                                    <span className="nav-card-num">{item.num}</span>
                                    <div className="nav-card-icon">{item.icon}</div>
                                    <h3 className="nav-card-title">{item.title}</h3>
                                    <p className="nav-card-desc">{item.desc}</p>
                                    <span className="nav-card-arrow">→</span>
                                </Link>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>
        </PageWrapper>
    );
}

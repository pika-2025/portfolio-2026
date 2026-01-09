import { motion } from 'framer-motion';
import PageWrapper from '../components/PageWrapper';
import './About.css';

const highlights = [
    { value: '3+', label: 'Years of Experience', icon: '⏱' },
    { value: '25+', label: 'Projects Completed', icon: '📦' },
    { value: '15+', label: 'Happy Clients', icon: '🤝' },
    { value: '10+', label: 'Technologies', icon: '⚡' },
];

const interests = ['Open Source', 'UI/UX Design', 'Problem Solving', 'Clean Code', 'Coffee ☕'];

export default function About() {
    return (
        <PageWrapper className="about-page">
            <section className="about-hero">
                <div className="container">
                    <div className="hero-grid">
                        <motion.div
                            className="hero-image-col"
                            initial={{ opacity: 0, x: -50 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.6 }}
                        >
                            <div className="image-frame">
                                <div className="image-placeholder">
                                    <span className="placeholder-emoji">👨‍💻</span>
                                </div>
                                <div className="frame-accent" />
                            </div>
                            <div className="image-label">
                                <span className="label-dot" />
                                <span>Based in India</span>
                            </div>
                        </motion.div>

                        <motion.div
                            className="hero-text-col"
                            initial={{ opacity: 0, x: 50 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.6, delay: 0.2 }}
                        >
                            <span className="label">About Me</span>
                            <h1>
                                I'm <span className="gradient-text">Your Name</span>,<br />
                                a creative developer.
                            </h1>
                            <div className="about-description">
                                <p>
                                    I'm a passionate developer who believes in the power of clean code
                                    and beautiful design. With a focus on creating seamless user experiences.
                                </p>
                                <p>
                                    When I'm not coding, you'll find me exploring new technologies
                                    or enjoying a good cup of coffee.
                                </p>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            <section className="stats-section">
                <div className="container">
                    <div className="stats-grid">
                        {highlights.map((item, i) => (
                            <motion.div
                                key={item.label}
                                className="stat-card"
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: i * 0.1 }}
                            >
                                <span className="stat-icon">{item.icon}</span>
                                <span className="stat-value gradient-text">{item.value}</span>
                                <span className="stat-label">{item.label}</span>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="section interests-section">
                <div className="container">
                    <motion.div
                        className="section-header"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        <span className="label">Interests</span>
                        <h2>What I'm passionate about</h2>
                    </motion.div>

                    <div className="interests-grid">
                        {interests.map((interest, i) => (
                            <motion.span
                                key={interest}
                                className="interest-tag hoverable"
                                whileHover={{ scale: 1.05 }}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.1 * i }}
                            >
                                {interest}
                            </motion.span>
                        ))}
                    </div>
                </div>
            </section>
        </PageWrapper>
    );
}

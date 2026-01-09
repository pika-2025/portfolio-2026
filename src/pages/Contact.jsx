import { useState } from 'react';
import { motion } from 'framer-motion';
import PageWrapper from '../components/PageWrapper';
import './Contact.css';

const contacts = [
    { icon: '📧', label: 'Email', value: 'hello@example.com', href: 'mailto:hello@example.com' },
    { icon: '📱', label: 'Phone', value: '+1 (234) 567-890', href: 'tel:+1234567890' },
    { icon: '📍', label: 'Location', value: 'City, Country', href: null },
];

const socials = [
    { name: 'GitHub', code: 'GH', url: 'https://github.com' },
    { name: 'LinkedIn', code: 'LI', url: 'https://linkedin.com' },
    { name: 'Twitter', code: 'TW', url: 'https://twitter.com' },
];

export default function Contact() {
    const [form, setForm] = useState({ name: '', email: '', message: '' });
    const [status, setStatus] = useState('idle');

    const handleSubmit = async (e) => {
        e.preventDefault();
        setStatus('sending');
        await new Promise(r => setTimeout(r, 1500));
        setStatus('sent');
        setForm({ name: '', email: '', message: '' });
        setTimeout(() => setStatus('idle'), 4000);
    };

    return (
        <PageWrapper className="contact-page">
            <section className="section">
                <div className="container">
                    <motion.div
                        className="page-header centered"
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                    >
                        <span className="label">
                            <span className="label-dot" />
                            Available for work
                        </span>
                        <h1>Let's work <span className="gradient-text">together</span></h1>
                        <p className="subtitle">Have a project? Let's create something amazing.</p>
                    </motion.div>

                    <div className="contact-grid">
                        <motion.div
                            className="contact-info"
                            initial={{ opacity: 0, x: -30 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.5, delay: 0.2 }}
                        >
                            <div className="info-cards">
                                {contacts.map((c, i) => (
                                    <motion.a
                                        key={c.label}
                                        href={c.href}
                                        className="info-card hoverable"
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: 0.3 + i * 0.1 }}
                                    >
                                        <span className="info-icon">{c.icon}</span>
                                        <div className="info-text">
                                            <span className="info-label">{c.label}</span>
                                            <span className="info-value">{c.value}</span>
                                        </div>
                                    </motion.a>
                                ))}
                            </div>

                            <div className="social-section">
                                <span className="social-label">Connect with me</span>
                                <div className="social-buttons">
                                    {socials.map((s) => (
                                        <a key={s.name} href={s.url} target="_blank" rel="noopener noreferrer" className="social-btn hoverable">
                                            {s.code}
                                        </a>
                                    ))}
                                </div>
                            </div>
                        </motion.div>

                        <motion.div
                            className="form-wrapper"
                            initial={{ opacity: 0, x: 30 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.5, delay: 0.3 }}
                        >
                            <form onSubmit={handleSubmit} className="contact-form">
                                <div className="form-group">
                                    <label htmlFor="name">Your Name</label>
                                    <input type="text" id="name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="John Doe" required />
                                </div>
                                <div className="form-group">
                                    <label htmlFor="email">Your Email</label>
                                    <input type="email" id="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="john@example.com" required />
                                </div>
                                <div className="form-group">
                                    <label htmlFor="message">Message</label>
                                    <textarea id="message" value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} placeholder="Tell me about your project..." rows="5" required />
                                </div>
                                <button type="submit" className={`btn btn-primary submit-btn ${status}`} disabled={status !== 'idle'}>
                                    {status === 'idle' && 'Send Message →'}
                                    {status === 'sending' && 'Sending...'}
                                    {status === 'sent' && '✓ Sent!'}
                                </button>
                            </form>
                        </motion.div>
                    </div>
                </div>
            </section>
        </PageWrapper>
    );
}

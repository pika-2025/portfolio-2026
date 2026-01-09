import { motion } from 'framer-motion';
import PageWrapper from '../components/PageWrapper';
import Card, { CardBadge, CardTitle, CardDescription, CardLink } from '../components/Card';
import './Certifications.css';

const certifications = [
    {
        id: 1,
        name: 'AWS Solutions Architect',
        issuer: 'Amazon Web Services',
        date: 'Dec 2023',
        icon: '☁️',
        link: '#',
    },
    {
        id: 2,
        name: 'React Developer Certificate',
        issuer: 'Meta',
        date: 'Oct 2023',
        icon: '⚛️',
        link: '#',
    },
    {
        id: 3,
        name: 'Google Cloud Professional',
        issuer: 'Google',
        date: 'Aug 2023',
        icon: '🌐',
        link: '#',
    },
    {
        id: 4,
        name: 'MongoDB Developer',
        issuer: 'MongoDB University',
        date: 'Jun 2023',
        icon: '🍃',
        link: '#',
    },
];

export default function Certifications() {
    return (
        <PageWrapper className="certifications-page">
            <section className="section">
                <div className="container">
                    <motion.div
                        className="page-header"
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                    >
                        <span className="label">Achievements</span>
                        <h1><span className="gradient-text">Certifications</span></h1>
                    </motion.div>

                    <div className="certs-grid">
                        {certifications.map((cert, i) => (
                            <motion.div
                                key={cert.id}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: i * 0.1 }}
                            >
                                <Card className="cert-card">
                                    <div className="cert-icon">{cert.icon}</div>
                                    <CardBadge variant="cool">{cert.date}</CardBadge>
                                    <CardTitle>{cert.name}</CardTitle>
                                    <CardDescription>{cert.issuer}</CardDescription>
                                    <CardLink href={cert.link}>Verify</CardLink>
                                </Card>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>
        </PageWrapper>
    );
}

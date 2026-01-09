import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import PageWrapper from '../components/PageWrapper';
import Card, { CardTitle, CardDescription, CardTags, CardLink, CardBadge } from '../components/Card';
import './Projects.css';

const projects = [
    {
        id: 1,
        title: 'E-Commerce Platform',
        description: 'Full-featured e-commerce with cart, checkout, and Stripe integration.',
        tags: ['React', 'Node.js', 'MongoDB', 'Stripe'],
        category: 'fullstack',
        featured: true,
        link: '#',
    },
    {
        id: 2,
        title: 'Task Management App',
        description: 'Collaborative task management with real-time updates.',
        tags: ['React', 'Firebase'],
        category: 'frontend',
        link: '#',
    },
    {
        id: 3,
        title: 'Weather Dashboard',
        description: 'Beautiful weather visualization with location-based forecasts.',
        tags: ['Vue.js', 'API'],
        category: 'frontend',
        link: '#',
    },
    {
        id: 4,
        title: 'Blog CMS',
        description: 'Content management system with markdown and SEO tools.',
        tags: ['Next.js', 'PostgreSQL'],
        category: 'fullstack',
        link: '#',
    },
    {
        id: 5,
        title: 'Portfolio Generator',
        description: 'Tool for developers to create beautiful portfolios.',
        tags: ['React', 'Node.js'],
        category: 'tool',
        link: '#',
    },
    {
        id: 6,
        title: 'API Gateway',
        description: 'Microservices gateway with rate limiting and caching.',
        tags: ['Node.js', 'Redis', 'Docker'],
        category: 'backend',
        link: '#',
    },
];

const filters = [
    { id: 'all', label: 'All' },
    { id: 'frontend', label: 'Frontend' },
    { id: 'backend', label: 'Backend' },
    { id: 'fullstack', label: 'Full Stack' },
];

export default function Projects() {
    const [active, setActive] = useState('all');
    const filtered = active === 'all' ? projects : projects.filter(p => p.category === active);

    return (
        <PageWrapper className="projects-page">
            <section className="section">
                <div className="container">
                    <motion.div
                        className="page-header"
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                    >
                        <span className="label">Portfolio</span>
                        <h1>Featured <span className="gradient-text">Projects</span></h1>
                    </motion.div>

                    <div className="filters">
                        {filters.map((f) => (
                            <button
                                key={f.id}
                                className={`filter-btn hoverable ${active === f.id ? 'active' : ''}`}
                                onClick={() => setActive(f.id)}
                            >
                                {f.label}
                            </button>
                        ))}
                    </div>

                    <motion.div className="projects-grid" layout>
                        <AnimatePresence mode="popLayout">
                            {filtered.map((project, i) => (
                                <motion.div
                                    key={project.id}
                                    layout
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0, scale: 0.9 }}
                                    transition={{ duration: 0.4, delay: i * 0.05 }}
                                >
                                    <Card variant={project.featured ? 'highlight' : 'default'} className="project-card">
                                        {project.featured && <CardBadge>Featured</CardBadge>}
                                        <CardTitle>{project.title}</CardTitle>
                                        <CardDescription>{project.description}</CardDescription>
                                        <CardTags tags={project.tags} />
                                        <div className="project-links">
                                            <CardLink href={project.link}>View Project</CardLink>
                                        </div>
                                    </Card>
                                </motion.div>
                            ))}
                        </AnimatePresence>
                    </motion.div>
                </div>
            </section>
        </PageWrapper>
    );
}

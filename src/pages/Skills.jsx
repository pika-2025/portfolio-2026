import { motion } from 'framer-motion';
import PageWrapper from '../components/PageWrapper';
import './Skills.css';

const skills = [
    {
        category: 'Frontend',
        color: '#ff6b35',
        items: [
            { name: 'React', level: 90 },
            { name: 'Next.js', level: 85 },
            { name: 'TypeScript', level: 80 },
            { name: 'JavaScript', level: 95 },
            { name: 'HTML/CSS', level: 95 },
        ],
    },
    {
        category: 'Backend',
        color: '#00d4aa',
        items: [
            { name: 'Node.js', level: 85 },
            { name: 'Python', level: 75 },
            { name: 'Express', level: 85 },
            { name: 'REST APIs', level: 90 },
        ],
    },
    {
        category: 'Database',
        color: '#ffd93d',
        items: [
            { name: 'MongoDB', level: 85 },
            { name: 'PostgreSQL', level: 75 },
            { name: 'MySQL', level: 70 },
        ],
    },
    {
        category: 'Tools',
        color: '#a855f7',
        items: [
            { name: 'Git', level: 90 },
            { name: 'Docker', level: 70 },
            { name: 'Figma', level: 80 },
        ],
    },
];

export default function Skills() {
    return (
        <PageWrapper className="skills-page">
            <section className="section">
                <div className="container">
                    <motion.div
                        className="page-header"
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                    >
                        <span className="label">My Skills</span>
                        <h1>Technologies I <span className="gradient-text">work with</span></h1>
                    </motion.div>

                    <div className="skills-grid">
                        {skills.map((category, catIndex) => (
                            <motion.div
                                key={category.category}
                                className="skill-category"
                                initial={{ opacity: 0, y: 40 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: catIndex * 0.1 }}
                            >
                                <div className="category-header">
                                    <div className="category-indicator" style={{ background: category.color }} />
                                    <h3>{category.category}</h3>
                                </div>

                                <div className="skills-list">
                                    {category.items.map((skill, skillIndex) => (
                                        <motion.div
                                            key={skill.name}
                                            className="skill-item"
                                            initial={{ opacity: 0, x: -20 }}
                                            whileInView={{ opacity: 1, x: 0 }}
                                            viewport={{ once: true }}
                                            transition={{ delay: catIndex * 0.1 + skillIndex * 0.05 }}
                                        >
                                            <div className="skill-header">
                                                <span className="skill-name">{skill.name}</span>
                                                <span className="skill-level">{skill.level}%</span>
                                            </div>
                                            <div className="skill-bar">
                                                <motion.div
                                                    className="skill-fill"
                                                    style={{ background: category.color }}
                                                    initial={{ width: 0 }}
                                                    whileInView={{ width: `${skill.level}%` }}
                                                    viewport={{ once: true }}
                                                    transition={{ duration: 0.8, delay: catIndex * 0.1 + skillIndex * 0.05 }}
                                                />
                                            </div>
                                        </motion.div>
                                    ))}
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>
        </PageWrapper>
    );
}

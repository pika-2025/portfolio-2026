import { motion } from 'framer-motion';
import PageWrapper from '../components/PageWrapper';
import './Education.css';

const education = [
    {
        id: 1,
        type: 'degree',
        title: 'Bachelor of Technology',
        field: 'Computer Science & Engineering',
        institution: 'Your University Name',
        location: 'City, Country',
        period: '2020 - 2024',
        grade: '8.5 CGPA',
        highlights: [
            'Specialized in Software Engineering',
            'Led university coding club',
            'Published research paper on AI/ML',
        ],
    },
    {
        id: 2,
        type: 'school',
        title: 'Higher Secondary (12th)',
        field: 'Science (PCM)',
        institution: 'Your School Name',
        location: 'City, Country',
        period: '2018 - 2020',
        grade: '92%',
        highlights: ['School topper in Computer Science', 'National Olympiad participant'],
    },
    {
        id: 3,
        type: 'school',
        title: 'Secondary (10th)',
        field: 'General',
        institution: 'Your School Name',
        location: 'City, Country',
        period: '2016 - 2018',
        grade: '95%',
        highlights: ['Academic excellence award', 'District science fair winner'],
    },
];

export default function Education() {
    return (
        <PageWrapper className="education-page">
            <section className="section">
                <div className="container">
                    {/* Header */}
                    <motion.div
                        className="page-header"
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                    >
                        <span className="label">Background</span>
                        <h1>
                            My <span className="gradient-text">Education</span>
                        </h1>
                        <p className="page-description">
                            The academic journey that shaped my technical foundation.
                        </p>
                    </motion.div>

                    {/* Timeline */}
                    <div className="timeline">
                        {education.map((item, i) => (
                            <motion.div
                                key={item.id}
                                className="timeline-item"
                                initial={{ opacity: 0, x: -50 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: i * 0.15 }}
                            >
                                <div className="timeline-marker">
                                    <div className="marker-ring">
                                        <div className="marker-dot" />
                                    </div>
                                    {i < education.length - 1 && <div className="marker-line" />}
                                </div>

                                <div className="timeline-content hoverable">
                                    <div className="content-header">
                                        <span className="period-badge">{item.period}</span>
                                        <span className="grade-badge">{item.grade}</span>
                                    </div>

                                    <h3 className="edu-title">{item.title}</h3>
                                    <p className="edu-field gradient-text">{item.field}</p>

                                    <div className="edu-meta">
                                        <span className="meta-item">
                                            <span className="meta-icon">🏛️</span>
                                            {item.institution}
                                        </span>
                                        <span className="meta-item">
                                            <span className="meta-icon">📍</span>
                                            {item.location}
                                        </span>
                                    </div>

                                    {item.highlights && (
                                        <ul className="highlights">
                                            {item.highlights.map((h, j) => (
                                                <li key={j}>{h}</li>
                                            ))}
                                        </ul>
                                    )}
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>
        </PageWrapper>
    );
}

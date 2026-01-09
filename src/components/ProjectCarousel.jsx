import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Card, { CardTitle, CardDescription, CardTags, CardLink } from './Card';
import './ProjectCarousel.css';

const PROJECTS = [
    {
        id: 1,
        title: 'E-Commerce Pro',
        description: 'Next-gen shopping experience with 3D product previews and AI recommendations.',
        tags: ['React', 'Three.js', 'Stripe'],
        image: '🛍️',
        link: '#'
    },
    {
        id: 2,
        title: 'TaskFlow AI',
        description: 'Smart project management with auto-scheduling based on team velocity.',
        tags: ['Next.js', 'OpenAI', 'Prisma'],
        image: '⚡',
        link: '#'
    },
    {
        id: 3,
        title: 'DevSocial',
        description: 'Decentralized social network for developers to share and collaborate.',
        tags: ['Web3', 'Solidity', 'React'],
        image: '🌐',
        link: '#'
    }
];

const slideVariants = {
    enter: (direction) => ({
        x: direction > 0 ? 300 : -300,
        opacity: 0,
    }),
    center: {
        x: 0,
        opacity: 1,
    },
    exit: (direction) => ({
        x: direction < 0 ? 300 : -300,
        opacity: 0,
    }),
};

export default function ProjectCarousel() {
    const [[page, direction], setPage] = useState([0, 0]);
    const [isAutoPlaying, setIsAutoPlaying] = useState(true);

    const currentIndex = ((page % PROJECTS.length) + PROJECTS.length) % PROJECTS.length;

    const paginate = (newDirection) => {
        setPage([page + newDirection, newDirection]);
        setIsAutoPlaying(false);
    };

    // Auto-play
    useEffect(() => {
        if (!isAutoPlaying) return;
        const timer = setInterval(() => {
            setPage(([p]) => [p + 1, 1]);
        }, 5000);
        return () => clearInterval(timer);
    }, [isAutoPlaying]);

    return (
        <div className="carousel">
            <div className="carousel-track">
                <AnimatePresence initial={false} custom={direction} mode="wait">
                    <motion.div
                        key={page}
                        custom={direction}
                        variants={slideVariants}
                        initial="enter"
                        animate="center"
                        exit="exit"
                        transition={{
                            x: { type: "spring", stiffness: 300, damping: 30 },
                            opacity: { duration: 0.3 },
                        }}
                        className="carousel-slide"
                    >
                        <div className="carousel-content glass">
                            <div className="carousel-visual">
                                <span className="project-emoji">{PROJECTS[currentIndex].image}</span>
                            </div>
                            <div className="carousel-info">
                                <div className="project-number">0{currentIndex + 1}</div>
                                <CardTitle>{PROJECTS[currentIndex].title}</CardTitle>
                                <CardDescription>{PROJECTS[currentIndex].description}</CardDescription>
                                <CardTags tags={PROJECTS[currentIndex].tags} />
                                <CardLink href={PROJECTS[currentIndex].link}>View Project</CardLink>
                            </div>
                        </div>
                    </motion.div>
                </AnimatePresence>
            </div>

            <div className="carousel-controls">
                <button className="carousel-btn" onClick={() => paginate(-1)}>←</button>
                <div className="carousel-dots">
                    {PROJECTS.map((_, idx) => (
                        <button
                            key={idx}
                            className={`dot ${idx === currentIndex ? 'active' : ''}`}
                            onClick={() => {
                                setPage([idx, idx > currentIndex ? 1 : -1]);
                                setIsAutoPlaying(false);
                            }}
                        />
                    ))}
                </div>
                <button className="carousel-btn" onClick={() => paginate(1)}>→</button>
            </div>
        </div>
    );
}

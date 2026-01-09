import { motion } from 'framer-motion';
import './Card.css';

export default function Card({
    children,
    className = '',
    variant = 'default',
    delay = 0,
    onClick,
    ...props
}) {
    return (
        <motion.div
            className={`card card-${variant} ${className}`}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.5, delay, ease: [0.16, 1, 0.3, 1] }}
            whileHover={{ y: -8 }}
            onClick={onClick}
            {...props}
        >
            <div className="card-shine" />
            {children}
        </motion.div>
    );
}

export function CardBadge({ children, variant = 'default' }) {
    return <span className={`card-badge badge-${variant}`}>{children}</span>;
}

export function CardIcon({ children, className = '' }) {
    return <div className={`card-icon ${className}`}>{children}</div>;
}

export function CardTitle({ children, className = '' }) {
    return <h3 className={`card-title ${className}`}>{children}</h3>;
}

export function CardDescription({ children, className = '' }) {
    return <p className={`card-description ${className}`}>{children}</p>;
}

export function CardMeta({ children, className = '' }) {
    return <div className={`card-meta ${className}`}>{children}</div>;
}

export function CardTags({ tags = [] }) {
    return (
        <div className="card-tags">
            {tags.map((tag, i) => (
                <span key={i} className="card-tag">{tag}</span>
            ))}
        </div>
    );
}

export function CardLink({ href, children }) {
    return (
        <a href={href} target="_blank" rel="noopener noreferrer" className="card-link hoverable">
            {children}
            <span className="link-arrow">↗</span>
        </a>
    );
}

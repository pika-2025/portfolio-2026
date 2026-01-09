import { motion } from 'framer-motion';

const variants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.6,
            ease: [0.16, 1, 0.3, 1],
        }
    },
};

export default function AnimatedSection({
    children,
    className = '',
    delay = 0,
    ...props
}) {
    return (
        <motion.section
            className={className}
            variants={variants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
            transition={{ delay }}
            {...props}
        >
            {children}
        </motion.section>
    );
}

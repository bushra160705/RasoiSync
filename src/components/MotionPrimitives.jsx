import { motion } from 'framer-motion';

const EDITORIAL_EASE = [0.22, 1, 0.36, 1];

export function FadeInUp({ children, delay = 0, className = '' }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay, ease: EDITORIAL_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

const listVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.06,
      delayChildren: 0.04,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 14 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.35,
      ease: EDITORIAL_EASE,
    },
  },
};

export function StaggerList({ children, className = '' }) {
  return (
    <motion.div
      variants={listVariants}
      initial="hidden"
      animate="visible"
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({ children, className = '' }) {
  return (
    <motion.div variants={itemVariants} className={className}>
      {children}
    </motion.div>
  );
}

export function InteractiveCard({ children, className = '', onClick }) {
  return (
    <motion.div
      whileHover={{ y: -4, scale: 1.01, rotateX: 0.8, rotateY: -0.8 }}
      whileTap={{ scale: 0.99 }}
      transition={{ duration: 0.25, ease: EDITORIAL_EASE }}
      onClick={onClick}
      style={{ transformPerspective: 1000 }}
      className={`bg-white border border-[#e0e0e0] rounded-lg shadow-[0_4px_20px_-2px_rgba(0,0,0,0.06)] hover:shadow-2xl hover:border-[#146ef5]/40 transition-all duration-300 ${className}`}
    >
      {children}
    </motion.div>
  );
}

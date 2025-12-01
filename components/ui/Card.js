import { motion } from 'framer-motion';

export default function Card({ children, variant = 'default', className = '' }) {
  const variants = {
    default: 'bg-gray-dark shadow-deep',
    premium: 'bg-gray-dark shadow-gold-glow border border-gold/10',
    glass: 'bg-gray-dark/50 backdrop-blur-sm shadow-deeper',
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className={`p-8 md:p-12 rounded-none ${variants[variant]} ${className}`}
    >
      {children}
    </motion.div>
  );
}

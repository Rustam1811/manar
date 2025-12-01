import { motion } from 'framer-motion';

export default function Button({ children, variant = 'primary', href, className = '', ...props }) {
  const baseStyles = 'px-8 py-4 rounded-none font-medium text-base transition-all duration-300 inline-block';
  
  const variants = {
    primary: 'bg-gold text-dark hover:bg-gold-light shadow-gold-glow hover:shadow-gold-glow-lg',
    secondary: 'border border-gold text-gold hover:bg-gold hover:text-dark',
  };

  const Component = href ? 'a' : 'button';

  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className="inline-block"
    >
      <Component
        href={href}
        className={`${baseStyles} ${variants[variant]} ${className}`}
        {...props}
      >
        {children}
      </Component>
    </motion.div>
  );
}

import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

export default function MockupCard({ delay = 0, depth = 0 }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], [depth * 50, -depth * 50]);

  return (
    <motion.div
      ref={ref}
      style={{ y }}
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay, duration: 0.8 }}
      className="relative"
    >
      <div className="aspect-[3/4] bg-gray-dark rounded-none shadow-gold-glow border border-gold/20 overflow-hidden">
        <div className="w-full h-full bg-gradient-to-br from-gray-mid to-gray-dark flex items-center justify-center">
          <div className="w-16 h-16 border border-gold/30 rounded-full animate-pulse" />
        </div>
      </div>
    </motion.div>
  );
}

import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { useTranslation } from 'next-i18next';
import LanguageSwitcher from './LanguageSwitcher';

export default function Header() {
  const { t } = useTranslation('common');
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-black/80 backdrop-blur-xl border-b border-white/10' : 'bg-transparent'
      }`}
    >
      <nav className="max-w-7xl mx-auto px-6 md:px-12 py-6 flex items-center justify-between">
        {/* Logo */}
        <a href="/" className="text-sm font-light text-white hover:text-accent transition-colors tracking-wider">
          MR
        </a>

        {/* Navigation */}
        <div className="hidden md:flex items-center space-x-12">
          <a href="#about" className="text-sm font-light text-gray hover:text-white transition-colors">Work</a>
          <a href="#contact" className="text-sm font-light text-gray hover:text-white transition-colors">Contact</a>
        </div>

        {/* Right Side */}
        <div className="flex items-center gap-8">
          <LanguageSwitcher />
        </div>
      </nav>
    </motion.header>
  );
}

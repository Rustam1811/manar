import { motion } from 'framer-motion';
import { useTranslation } from 'next-i18next';

export default function CTA() {
  const { t } = useTranslation('common');

  return (
    <section id="contact" className="min-h-screen px-6 lg:px-12 bg-black flex items-center">
      <div className="max-w-7xl mx-auto w-full">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="space-y-16"
        >
          <h2 className="text-display font-light text-white">
            Let's work.
          </h2>

          <div className="grid md:grid-cols-2 gap-8 max-w-2xl">
            <a
              href="mailto:rustam@example.com"
              className="text-2xl font-light text-gray hover:text-accent transition-colors duration-300"
            >
              Email
            </a>
            <a
              href="https://t.me/yourusername"
              className="text-2xl font-light text-gray hover:text-accent transition-colors duration-300"
            >
              Telegram
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

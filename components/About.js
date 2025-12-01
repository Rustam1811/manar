import { motion } from 'framer-motion';
import { useTranslation } from 'next-i18next';

export default function About() {
  return (
    <section id="about" className="min-h-screen bg-black px-6 lg:px-12 flex items-center">
      <div className="max-w-7xl mx-auto w-full">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="grid lg:grid-cols-2 gap-24 items-center"
        >
          <div>
            <h2 className="text-hero font-light text-white mb-8">
              Craft.
            </h2>
          </div>
          <div className="space-y-6">
            <p className="text-xl text-gray font-light leading-relaxed">
              Разработчик и продакт. Optimus, Coffee App, B2B Завод, WayToTalk.
            </p>
            <p className="text-lg text-gray/60 font-light">
              Создаю продукты, которые работают.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

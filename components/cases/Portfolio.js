import { motion } from 'framer-motion';
import { useTranslation } from 'next-i18next';

export default function Portfolio() {
  const { t } = useTranslation('common');

  const projects = [
    {
      name: t('projects.optimus.name'),
      task: t('projects.optimus.task'),
      solution: t('projects.optimus.solution'),
      result: t('projects.optimus.result'),
      image: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?w=800&q=80',
    },
    {
      name: t('projects.coffee.name'),
      task: t('projects.coffee.task'),
      solution: t('projects.coffee.solution'),
      result: t('projects.coffee.result'),
      image: 'https://images.unsplash.com/photo-1511920170033-f8396924c348?w=800&q=80',
    },
    {
      name: t('projects.b2b.name'),
      task: t('projects.b2b.task'),
      solution: t('projects.b2b.solution'),
      result: t('projects.b2b.result'),
      image: 'https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=800&q=80',
    },
    {
      name: t('projects.waytotalk.name'),
      task: t('projects.waytotalk.task'),
      solution: t('projects.waytotalk.solution'),
      result: t('projects.waytotalk.result'),
      image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&q=80',
    },
  ];

  return (
    <section id="portfolio" className="py-32 px-6 lg:px-12 bg-black">
      <div className="max-w-7xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="text-display font-light text-white mb-24"
        >
          Selected Work
        </motion.h2>

        <div className="space-y-24">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: index * 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="group cursor-pointer grid md:grid-cols-2 gap-12 items-center border-t border-white/10 pt-24"
            >
              {/* Content */}
              <div className="space-y-6">
                <h3 className="text-5xl font-light text-white group-hover:text-accent transition-colors duration-500">
                  {project.name}
                </h3>
                <p className="text-lg text-gray font-light">{project.task}</p>
                <div className="text-sm text-gray/60 font-light space-y-1">
                  <div>{project.solution}</div>
                  <div className="text-accent">{project.result}</div>
                </div>
              </div>

              {/* Image */}
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src={project.image}
                  alt={project.name}
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

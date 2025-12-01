import { motion } from 'framer-motion';
import { useTranslation } from 'next-i18next';

export default function Services() {
  const { t } = useTranslation('common');

  const services = [
    { title: t('services.service1_title'), desc: t('services.service1_desc') },
    { title: t('services.service2_title'), desc: t('services.service2_desc') },
    { title: t('services.service3_title'), desc: t('services.service3_desc') },
    { title: t('services.service4_title'), desc: t('services.service4_desc') },
  ];

  return (
    <section id="services" className="py-32 px-6 lg:px-12 bg-black">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="grid md:grid-cols-4 gap-12"
        >
          {services.map((service, index) => (
            <div key={index} className="space-y-4">
              <div className="text-sm font-light text-gray/40">0{index + 1}</div>
              <h3 className="text-xl font-light text-white">
                {service.title}
              </h3>
              <p className="text-sm text-gray/60 font-light leading-relaxed">
                {service.desc}
              </p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

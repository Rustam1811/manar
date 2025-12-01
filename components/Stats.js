// file: components/Stats.js

export default function Stats() {
  const stats = [
    { number: '5+', label: 'лет опыта', sublabel: 'от учителя до продакта' },
    { number: '15+', label: 'запущенных проектов', sublabel: 'в production с пользователями' },
    { number: '4', label: 'ключевых рынка', sublabel: 'EdTech, B2B, SaaS, HoReCa' },
    { number: '100%', label: 'владение продуктом', sublabel: 'дизайн + код + метрики' },
  ];

  return (
    <section className="py-20 px-6 lg:px-8 bg-gradient-to-b from-gold/5 to-transparent">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {stats.map((stat, index) => (
            <div key={index} className="text-center space-y-2 group">
              <div className="text-4xl lg:text-6xl font-bold text-gold group-hover:scale-110 transition-transform duration-500">
                {stat.number}
              </div>
              <div className="text-base lg:text-lg font-semibold">{stat.label}</div>
              <div className="text-xs lg:text-sm text-gray-500">{stat.sublabel}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

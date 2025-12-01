// file: components/Trust.js

// Combined Process + Context section
export default function Trust() {
  const steps = [
    {
      number: '1',
      title: 'Диагностика',
      description: 'Разбираю задачу, контекст и ограничения. Понимаю, где настоящая боль, а где лишние хотелки.',
    },
    {
      number: '2',
      title: 'Дизайн и прототип',
      description: 'Собираю структуру, роли и пользовательские сценарии. Делаю прототип, по которому всем понятно, что будет в продукте.',
    },
    {
      number: '3',
      title: 'Разработка и MVP',
      description: 'Реализую интерфейсы и логику на Next.js и Firebase. Готовый продукт можно показать команде, клиентам и партнёрам.',
    },
    {
      number: '4',
      title: 'Рост и поддержка',
      description: 'Смотрим, как люди реально пользуются продуктом, что мешает и что помогает. Добавляем нужное, убираем лишнее, оптимизируем.',
    },
  ];

  const contextPoints = [
    {
      title: 'Образование',
      description: 'Работал учителем и видел школу изнутри. Понимаю расписания, нагрузку учителей, ожидания родителей и страхи директора.',
    },
    {
      title: 'Производство',
      description: 'Работаю с заводом и тяжёлым B2B. Знаю, что такое техзадания, сроки, спецификации, референс-листы и переговоры с иностранными партнёрами.',
    },
    {
      title: 'Собственные продукты',
      description: 'Создаю свои сервисы и несу за них ответственность. Это учит думать не только кодом, но и деньгами, доверием и долгой жизнью продукта.',
    },
  ];

  return (
    <section className="py-24 bg-dark relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <div className="mb-20 max-w-2xl">
          <h2 className="text-5xl md:text-6xl font-bold mb-6 text-white tracking-tight">
            Процесс и контекст
          </h2>
          <p className="text-lg text-lightgray/80">
            Как я работаю и почему понимаю бизнес не только с экрана.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16">
          {/* Left: Process steps */}
          <div>
            <h3 className="text-2xl font-bold mb-8 text-white">Этапы работы</h3>
            <div className="space-y-6">
              {steps.map((step) => (
                <div
                  key={step.number}
                  className="glass p-6 rounded-xl hover:glow-gold transition-all duration-500 group"
                >
                  <div className="flex items-start gap-4">
                    <div className="text-gold/40 text-4xl font-bold leading-none group-hover:text-gold/70 transition-colors">
                      {step.number}
                    </div>
                    <div className="flex-1">
                      <h4 className="text-lg font-bold mb-2 text-white tracking-tight">
                        {step.title}
                      </h4>
                      <p className="text-sm text-lightgray/60 leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Context cards */}
          <div>
            <h3 className="text-2xl font-bold mb-8 text-white">Опыт в реальных нишах</h3>
            <div className="space-y-6">
              {contextPoints.map((point, index) => (
                <div 
                  key={index} 
                  className="glass p-6 rounded-xl hover:glow-gold transition-all duration-500"
                >
                  <h4 className="text-lg font-bold mb-2 text-white tracking-tight">
                    {point.title}
                  </h4>
                  <p className="text-sm text-lightgray/60 leading-relaxed">
                    {point.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

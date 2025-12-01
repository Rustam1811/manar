// file: components/Capabilities.js

export default function Capabilities() {
  const capabilities = [
    {
      title: 'Продукт от идеи до запуска',
      details: 'Помогаю сформулировать задачу, приоритезировать фичи и собрать понятный план. Собираю MVP, которое можно показывать живым пользователям и инвесторам, а не складывать в папку "когда-нибудь".',
    },
    {
      title: 'UX/UI дизайн, который упрощает жизнь',
      details: 'Делаю интерфейсы без визуального шума: понятно, что нажать, куда смотреть и как действовать. Учитываю роли: директор, владелец, бариста, учитель, родитель, сотрудник завода.',
    },
    {
      title: 'Разработка фронтенда и MVP',
      details: 'Собираю быстрые и надёжные интерфейсы на Next.js и React. Интегрирую Firebase/Firestore, авторизацию, PWA и адаптацию под мобильные — всё как в боевом проекте.',
    },
    {
      title: 'Инфраструктура и поддержка',
      details: 'Настраиваю деплой, окружения и доступы так, чтобы продукт не падал от каждой правки. Помогаю команде освоиться: показываю, как жить с проектом дальше без меня.',
    },
  ];

  return (
    <section className="py-40 px-6 lg:px-12">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20 space-y-4">
          <h2 className="text-4xl lg:text-5xl font-bold tracking-tight">Что я делаю</h2>
          <p className="text-xl text-lightgray/70 max-w-3xl mx-auto">
            Набор ключевых компетенций для продукта, который действительно работает.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 gap-8">
          {capabilities.map((item, index) => (
            <div 
              key={index}
              className="group p-10 glass rounded-2xl hover:glow-gold transition-all duration-500"
            >
              <h3 className="text-xl font-bold mb-4 tracking-tight text-white leading-tight">{item.title}</h3>
              <p className="text-lightgray/70 leading-relaxed text-base">{item.details}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

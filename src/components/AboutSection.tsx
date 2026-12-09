import { Reveal } from './Reveal';

export function AboutSection() {
  return (
    <section id="about" className="pb-8 pt-4 sm:pb-16">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 sm:grid-cols-[0.9fr_1.1fr] sm:items-center">
        <Reveal>
          <div className="overflow-hidden rounded-card shadow-soft">
            <img
              src="https://images.pexels.com/photos/15801049/pexels-photo-15801049.jpeg?auto=compress&cs=tinysrgb&w=900"
              alt="Завтрак в кофейне МАРСО и ЗЕРНО"
              loading="lazy"
              className="aspect-[4/3] w-full object-cover transition-transform duration-700 hover:scale-105"
            />
          </div>
        </Reveal>
        <Reveal delay={150}>
          <span className="eyebrow text-terracotta">О кофейне</span>
          <h2 className="headline mt-4 text-4xl sm:text-5xl">
            Маленькая пекарня с{' '}
            <span className="italic text-forest">большой любовью</span> к деталям
          </h2>
          <p className="mt-5 leading-relaxed text-muted">
            «МАРСО & ЗЕРНО» — это спешелти-кофейня и ремесленная пекарня в одном
            доме. Мы обжариваем зерно каждую неделю, томим круассанное тесто
            двое суток и верим, что доброе утро — дело рук бариста.
          </p>
          <div className="mt-8 grid grid-cols-3 gap-4 text-center">
            {[
              { num: '88+', label: 'баллов SCA у зерна' },
              { num: '48 ч', label: 'ферментация теста' },
              { num: '7:30', label: 'открытие каждый день' },
            ].map((stat) => (
              <div
                key={stat.label}
                className="rounded-[20px] bg-white p-4 shadow-soft"
              >
                <p className="font-serif text-3xl font-semibold text-forest">
                  {stat.num}
                </p>
                <p className="mt-1 text-[11px] font-semibold leading-snug text-muted">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

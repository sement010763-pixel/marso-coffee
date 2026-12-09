import { Star, ArrowDown } from 'lucide-react';
import { Reveal } from './Reveal';

const avatars = [
  'https://images.pexels.com/photos/4349954/pexels-photo-4349954.jpeg?auto=compress&cs=tinysrgb&w=96&h=96&fit=crop',
  'https://images.pexels.com/photos/6612597/pexels-photo-6612597.jpeg?auto=compress&cs=tinysrgb&w=96&h=96&fit=crop',
  'https://images.pexels.com/photos/373639/pexels-photo-373639.jpeg?auto=compress&cs=tinysrgb&w=96&h=96&fit=crop',
  'https://images.pexels.com/photos/2159093/pexels-photo-2159093.jpeg?auto=compress&cs=tinysrgb&w=96&h=96&fit=crop',
];

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-32 sm:pt-40 pb-16 sm:pb-24">
      <div
        aria-hidden
        className="pointer-events-none absolute -top-32 -right-40 h-[480px] w-[480px] rounded-full bg-terracottaSoft blur-3xl opacity-60"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute top-64 -left-48 h-[420px] w-[420px] rounded-full bg-forest-mist blur-3xl opacity-70"
      />

      <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-5 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10">
        <div>
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-pill border border-forest/15 bg-white/70 px-4 py-2 text-xs font-bold tracking-wide text-forest">
              <span className="h-2 w-2 rounded-full bg-terracotta" />
              Открыты с 07:30 • Спешелти и выпечка
            </span>
          </Reveal>

          <Reveal delay={100}>
            <h1 className="headline mt-7 text-[2.75rem] leading-[1.05] sm:text-6xl lg:text-[4.4rem]">
              Утро начинается с правильного{' '}
              <span className="italic text-forest">зерна</span> и тёплого{' '}
              <span className="italic text-terracotta">круассана</span>
            </h1>
          </Reveal>

          <Reveal delay={200}>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-muted">
              Спешелти-кофейня и пекарня в духе Парижа и Скандинавии: зерно
              88+ баллов, ремесленные круассаны и завтраки весь день.
            </p>
          </Reveal>

          <Reveal delay={300}>
            <div className="mt-9 flex flex-wrap items-center gap-3.5">
              <a
                href="#menu"
                className="rounded-pill bg-forest px-8 py-4 text-sm font-bold text-cream shadow-soft transition-all hover:-translate-y-0.5 hover:bg-forest-light hover:shadow-lift"
              >
                Смотреть меню
              </a>
              <a
                href="#booking"
                className="rounded-pill border border-ink/15 bg-white px-8 py-4 text-sm font-bold text-ink transition-all hover:-translate-y-0.5 hover:border-forest hover:text-forest"
              >
                Забронировать стол
              </a>
            </div>
          </Reveal>

          <Reveal delay={400}>
            <div className="mt-10 flex items-center gap-4">
              <div className="flex -space-x-3">
                {avatars.map((src, i) => (
                  <img
                    key={i}
                    src={src}
                    alt="Гость кофейни"
                    className="h-10 w-10 rounded-full border-2 border-cream object-cover"
                    loading="lazy"
                  />
                ))}
              </div>
              <div className="text-sm">
                <div className="flex items-center gap-1 font-bold text-ink">
                  4.9 <Star size={14} className="fill-terracotta text-terracotta" />
                  <span className="font-medium text-muted">на Яндекс Картах</span>
                </div>
                <div className="text-muted">340+ отзывов гостей</div>
              </div>
            </div>
          </Reveal>
        </div>

        <Reveal delay={200} className="relative">
          <div className="relative mx-auto max-w-[460px]">
            <div
              aria-hidden
              className="absolute -inset-4 rounded-[36px] border border-forest/10"
            />
            <div className="overflow-hidden rounded-card shadow-lift">
              <img
                src="https://images.pexels.com/photos/16050906/pexels-photo-16050906.jpeg?auto=compress&cs=tinysrgb&w=920"
                alt="Латте-арт и свежие круассаны"
                className="aspect-[4/5] w-full object-cover transition-transform duration-700 hover:scale-105"
              />
            </div>

            <div className="glass animate-float-slow absolute -bottom-6 -left-4 max-w-[260px] rounded-card border border-white/70 p-5 shadow-lift sm:-left-10">
              <p className="eyebrow text-terracotta">Хит утра</p>
              <p className="mt-2 font-serif text-xl font-semibold leading-snug text-ink">
                Фисташковый круассан + Флэт уайт
              </p>
              <p className="mt-2 text-2xl font-extrabold text-forest">540 ₽</p>
            </div>

            <div className="absolute -right-3 top-8 hidden rounded-pill bg-white px-4 py-2.5 shadow-soft sm:flex items-center gap-2 text-xs font-bold text-ink">
              <ArrowDown size={14} className="text-terracotta" />
              Свежая обжарка недели
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

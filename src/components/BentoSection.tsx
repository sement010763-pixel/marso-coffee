import { Leaf, HeartHandshake } from 'lucide-react';
import { Reveal, SectionHeader } from './Reveal';

export function BentoSection() {
  return (
    <section id="atmosphere" className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeader
          eyebrow="Атмосфера"
          title={
            <>
              Место, где хочется <span className="italic text-forest">остаться</span>
            </>
          }
          subtitle="Светлый зал с растениями, запах свежей выпечки и бариста, который помнит ваш любимый напиток."
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-3 lg:grid-rows-2">
          <Reveal className="lg:col-span-2 lg:row-span-2">
            <div className="group relative h-72 overflow-hidden rounded-card shadow-soft sm:h-full sm:min-h-[480px]">
              <img
                src="https://images.pexels.com/photos/28097270/pexels-photo-28097270.jpeg?auto=compress&cs=tinysrgb&w=1400"
                alt="Светлый зал кофейни с растениями"
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/45 to-transparent p-7">
                <p className="font-serif text-2xl font-semibold text-white">
                  Светлый зал с зеленью и солнцем
                </p>
                <p className="mt-1 text-sm text-white/80">
                  60 посадочных мест, веранда и тихий зал для работы
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div className="flex h-full flex-col justify-between gap-6 rounded-card bg-forest p-8 text-cream shadow-soft">
              <Leaf size={30} className="text-terracotta" />
              <div>
                <h3 className="font-serif text-2xl font-semibold">
                  100% спешелти зерно
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-cream/75">
                  Прямая поставка с ферм Эфиопии, Бразилии и Колумбии. Обжарка —
                  каждую неделю, баллы SCA — от 88.
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={200}>
            <div className="group relative h-64 overflow-hidden rounded-card shadow-soft">
              <img
                src="https://images.pexels.com/photos/13735849/pexels-photo-13735849.jpeg?auto=compress&cs=tinysrgb&w=1000"
                alt="Бариста за работой"
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/45 to-transparent p-6">
                <p className="font-serif text-xl font-semibold text-white">
                  Бариста за работой
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={120} className="lg:col-span-2">
            <div className="flex h-full flex-col justify-between gap-6 rounded-card bg-terracottaSoft p-8 sm:flex-row sm:items-center">
              <div className="flex items-start gap-5">
                <HeartHandshake size={30} className="shrink-0 text-terracotta" />
                <div>
                  <h3 className="font-serif text-2xl font-semibold text-ink">
                    Dog-friendly
                  </h3>
                  <p className="mt-2 max-w-sm text-sm leading-relaxed text-ink/70">
                    Угощаем ваших питомцев особым «пучини» — и всегда рады
                    четырёхлапым гостям на веранде и в зале.
                  </p>
                </div>
              </div>
              <img
                src="https://images.pexels.com/photos/27680100/pexels-photo-27680100.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop"
                alt="Собака в кофейне"
                loading="lazy"
                className="h-28 w-40 shrink-0 rounded-[20px] object-cover shadow-soft"
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

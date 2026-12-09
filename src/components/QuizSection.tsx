import { useState } from 'react';
import { Sparkles, ArrowRight } from 'lucide-react';
import { quizOptions, quizResults, type MoodId } from '../data/menu';
import { Reveal, SectionHeader } from './Reveal';

export function QuizSection() {
  const [mood, setMood] = useState<MoodId | null>(null);
  const result = mood ? quizResults[mood] : null;

  return (
    <section id="quiz" className="py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5">
        <div className="overflow-hidden rounded-card bg-forest-mist/70 p-8 sm:p-14">
          <SectionHeader
            eyebrow="Гид по вкусу"
            title={
              <>
                Подбор вашего{' '}
                <span className="italic text-terracotta">идеального кофе</span>
              </>
            }
            subtitle="Три вопроса — и бариста подскажет напиток, который подойдёт именно вам."
          />

          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            {quizOptions.map((opt, i) => (
              <Reveal key={opt.id} delay={i * 100}>
                <button
                  onClick={() => setMood(opt.id)}
                  className={`w-full rounded-card border p-6 text-left transition-all duration-300 hover:-translate-y-1 ${
                    mood === opt.id
                      ? 'border-forest bg-forest text-cream shadow-lift'
                      : 'border-forest/15 bg-white text-ink hover:border-forest'
                  }`}
                >
                  <Sparkles
                    size={22}
                    className={mood === opt.id ? 'text-terracotta' : 'text-terracotta'}
                  />
                  <span className="mt-4 block font-serif text-2xl font-semibold">
                    {opt.label}
                  </span>
                  <span
                    className={`mt-1 block text-sm ${
                      mood === opt.id ? 'text-cream/70' : 'text-muted'
                    }`}
                  >
                    {opt.hint}
                  </span>
                </button>
              </Reveal>
            ))}
          </div>

          {result && (
            <Reveal key={result.name}>
              <div className="mt-8 overflow-hidden rounded-card bg-white shadow-lift">
                <div className="grid sm:grid-cols-[280px_1fr]">
                  <img
                    src={result.image}
                    alt={result.name}
                    className="h-52 w-full object-cover sm:h-full"
                  />
                  <div className="flex flex-col justify-center p-7 sm:p-10">
                    <p className="eyebrow text-terracotta">Рекомендация бариста</p>
                    <h3 className="headline mt-3 text-3xl">{result.name}</h3>
                    <p className="mt-3 leading-relaxed text-muted">
                      {result.description}
                    </p>
                    <p className="mt-3 text-sm italic text-terracotta">
                      {result.notes}
                    </p>
                    <div className="mt-6 flex flex-wrap items-center gap-5">
                      <span className="text-2xl font-extrabold text-forest">
                        {result.price} ₽
                      </span>
                      <a
                        href="#booking"
                        className="flex items-center gap-2 rounded-pill bg-forest px-6 py-3 text-sm font-bold text-cream transition-all hover:-translate-y-0.5 hover:bg-forest-light"
                      >
                        Заказать <ArrowRight size={15} />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          )}
        </div>
      </div>
    </section>
  );
}

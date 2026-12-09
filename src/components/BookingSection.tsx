import { useState, type FormEvent } from 'react';
import { MapPin, Clock, Phone, Send, MessageCircle, Check, Loader2 } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { Reveal, SectionHeader } from './Reveal';

const zones = [
  { id: 'window', label: 'У окна' },
  { id: 'hall', label: 'В тихом зале' },
  { id: 'veranda', label: 'На веранде' },
];

const zoneLabels: Record<string, string> = {
  window: 'У окна',
  hall: 'В тихом зале',
  veranda: 'На веранде',
};

interface FormState {
  name: string;
  phone: string;
  date: string;
  guests: number;
  zone: string;
}

const initialForm: FormState = {
  name: '',
  phone: '',
  date: '',
  guests: 2,
  zone: 'window',
};

export function BookingSection() {
  const [form, setForm] = useState<FormState>(initialForm);
  const [status, setStatus] = useState<'idle' | 'sending' | 'done' | 'error'>('idle');

  const set = (key: keyof FormState, value: string | number) =>
    setForm((f) => ({ ...f, [key]: value }));

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (status === 'sending') return;
    setStatus('sending');
    const { error } = await supabase.from('bookings').insert({
      name: form.name.trim(),
      phone: form.phone.trim(),
      date: form.date,
      guests: form.guests,
      zone: zoneLabels[form.zone] ?? form.zone,
    });
    if (error) {
      setStatus('error');
      return;
    }
    setStatus('done');
  }

  const inputCls =
    'w-full rounded-[18px] border border-ink/10 bg-cream/60 px-5 py-3.5 text-sm font-medium text-ink outline-none transition-all placeholder:text-muted/60 focus:border-forest focus:bg-white';

  return (
    <section id="booking" className="py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeader
          eyebrow="Контакты и бронь"
          title={
            <>
              Забронируйте <span className="italic text-terracotta">свой столик</span>
            </>
          }
        />

        <div className="mt-12 grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <Reveal>
            <div className="relative h-full rounded-card bg-white p-8 shadow-soft sm:p-10">
              {status === 'done' ? (
                <div className="flex h-full min-h-[420px] flex-col items-center justify-center text-center">
                  <span className="grid h-16 w-16 place-items-center rounded-full bg-forest text-cream">
                    <Check size={28} />
                  </span>
                  <h3 className="headline mt-6 text-3xl">Столик забронирован!</h3>
                  <p className="mt-3 max-w-sm text-muted">
                    {form.name}, мы ждём вас {form.date ? ` ${new Date(form.date + 'T00:00:00').toLocaleDateString('ru-RU', { day: 'numeric', month: 'long' })}` : ''} — зона «{zoneLabels[form.zone]}». Мы позвоним для подтверждения.
                  </p>
                  <button
                    onClick={() => {
                      setForm(initialForm);
                      setStatus('idle');
                    }}
                    className="mt-8 rounded-pill border border-ink/15 px-7 py-3 text-sm font-bold transition-colors hover:border-forest hover:text-forest"
                  >
                    Забронировать ещё раз
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label className="mb-2 block text-xs font-bold uppercase tracking-wider text-muted">
                        Имя
                      </label>
                      <input
                        required
                        value={form.name}
                        onChange={(e) => set('name', e.target.value)}
                        placeholder="Как к вам обращаться"
                        className={inputCls}
                      />
                    </div>
                    <div>
                      <label className="mb-2 block text-xs font-bold uppercase tracking-wider text-muted">
                        Телефон
                      </label>
                      <input
                        required
                        type="tel"
                        value={form.phone}
                        onChange={(e) => set('phone', e.target.value)}
                        placeholder="+7 (___) ___-__-__"
                        className={inputCls}
                      />
                    </div>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label className="mb-2 block text-xs font-bold uppercase tracking-wider text-muted">
                        Дата
                      </label>
                      <input
                        required
                        type="date"
                        value={form.date}
                        min={new Date().toISOString().slice(0, 10)}
                        onChange={(e) => set('date', e.target.value)}
                        className={inputCls}
                      />
                    </div>
                    <div>
                      <label className="mb-2 block text-xs font-bold uppercase tracking-wider text-muted">
                        Количество гостей
                      </label>
                      <select
                        value={form.guests}
                        onChange={(e) => set('guests', Number(e.target.value))}
                        className={inputCls}
                      >
                        {[1, 2, 3, 4, 5, 6, 8, 10].map((n) => (
                          <option key={n} value={n}>
                            {n} {n === 1 ? 'гость' : n < 5 ? 'гостя' : 'гостей'}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="mb-2 block text-xs font-bold uppercase tracking-wider text-muted">
                      Зона
                    </label>
                    <div className="flex flex-wrap gap-2.5">
                      {zones.map((z) => (
                        <button
                          type="button"
                          key={z.id}
                          onClick={() => set('zone', z.id)}
                          className={`rounded-pill px-5 py-2.5 text-sm font-bold transition-all ${
                            form.zone === z.id
                              ? 'bg-forest text-cream shadow-soft'
                              : 'border border-ink/10 bg-cream/60 text-ink/70 hover:border-forest hover:text-forest'
                          }`}
                        >
                          {z.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {status === 'error' && (
                    <p className="rounded-[18px] bg-terracottaSoft px-5 py-3 text-sm font-medium text-ink">
                      Не получилось отправить бронь. Позвоните нам, пожалуйста, по телефону ниже.
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={status === 'sending'}
                    className="mt-2 flex items-center justify-center gap-2 rounded-pill bg-forest px-8 py-4 text-sm font-bold text-cream shadow-soft transition-all hover:-translate-y-0.5 hover:bg-forest-light disabled:opacity-60"
                  >
                    {status === 'sending' ? (
                      <>
                        Отправляем <Loader2 size={16} className="animate-spin" />
                      </>
                    ) : (
                      'Забронировать стол'
                    )}
                  </button>
                </form>
              )}
            </div>
          </Reveal>

          <Reveal delay={150}>
            <div className="flex h-full flex-col gap-5">
              <div className="flex flex-col gap-4 rounded-card bg-white p-8 shadow-soft">
                <div className="flex items-start gap-4">
                  <MapPin size={20} className="mt-0.5 shrink-0 text-terracotta" />
                  <p className="text-sm leading-relaxed">
                    <span className="font-bold">Москва, Столешников переулок, 7</span>
                    <span className="block text-muted">2 минуты от метро, вход с внутреннего дворика</span>
                  </p>
                </div>
                <div className="flex items-start gap-4">
                  <Clock size={20} className="mt-0.5 shrink-0 text-terracotta" />
                  <p className="text-sm leading-relaxed">
                    <span className="font-bold">Пн–Пт 07:30–22:00</span>
                    <span className="block text-muted">Сб–Вс 08:00–23:00</span>
                  </p>
                </div>
                <a href="tel:+74951234567" className="flex items-center gap-4 group">
                  <Phone size={20} className="shrink-0 text-terracotta" />
                  <span className="text-sm font-bold transition-colors group-hover:text-forest">
                    +7 (495) 123-45-67
                  </span>
                </a>
                <div className="mt-1 flex gap-3">
                  <a
                    href="https://t.me/marsozerno"
                    target="_blank"
                    rel="noreferrer"
                    className="flex flex-1 items-center justify-center gap-2 rounded-pill bg-forest px-5 py-3 text-xs font-bold text-cream transition-all hover:-translate-y-0.5 hover:bg-forest-light"
                  >
                    <Send size={14} /> Telegram
                  </a>
                  <a
                    href="https://wa.me/74951234567"
                    target="_blank"
                    rel="noreferrer"
                    className="flex flex-1 items-center justify-center gap-2 rounded-pill border border-forest/20 px-5 py-3 text-xs font-bold text-forest transition-all hover:-translate-y-0.5 hover:bg-forest-mist"
                  >
                    <MessageCircle size={14} /> WhatsApp
                  </a>
                </div>
              </div>

              <div className="relative flex-1 overflow-hidden rounded-card border border-ink/10 bg-forest-mist/50 shadow-soft min-h-[220px]">
                <div
                  aria-hidden
                  className="absolute inset-0 opacity-[0.55]"
                  style={{
                    backgroundImage:
                      'linear-gradient(rgba(31,58,46,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(31,58,46,0.08) 1px, transparent 1px)',
                    backgroundSize: '28px 28px',
                  }}
                />
                <div
                  aria-hidden
                  className="absolute left-1/2 top-1/2 h-px w-[130%] -translate-x-1/2 -rotate-[24deg] bg-terracotta/50"
                />
                <div
                  aria-hidden
                  className="absolute left-1/2 top-1/2 h-px w-[130%] -translate-x-1/2 rotate-[38deg] bg-forest/25"
                />
                <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-center">
                  <span className="inline-grid h-12 w-12 place-items-center rounded-full bg-forest text-cream shadow-lift">
                    <MapPin size={20} />
                  </span>
                  <p className="mt-3 text-xs font-bold text-ink">Мы на карте</p>
                  <p className="text-[11px] text-muted">Столешников пер., 7</p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

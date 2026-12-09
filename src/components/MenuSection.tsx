import { useState } from 'react';
import { Plus, Check } from 'lucide-react';
import { categories, menuItems, type Category, type MenuItem } from '../data/menu';
import { Reveal, SectionHeader } from './Reveal';

interface MenuSectionProps {
  order: string[];
  onToggle: (id: string) => void;
}

function MenuCard({
  item,
  added,
  onToggle,
  delay,
}: {
  item: MenuItem;
  added: boolean;
  onToggle: () => void;
  delay: number;
}) {
  return (
    <Reveal delay={delay} className="h-full">
      <article className="group flex h-full flex-col overflow-hidden rounded-card bg-white shadow-soft transition-all duration-300 hover:-translate-y-2 hover:shadow-lift">
        <div className="overflow-hidden">
          <img
            src={item.image}
            alt={item.name}
            loading="lazy"
            className="aspect-[4/3] w-full object-cover transition-transform duration-700 group-hover:scale-[1.06]"
          />
        </div>
        <div className="flex flex-1 flex-col p-6">
          <div className="flex items-start justify-between gap-3">
            <h3 className="font-serif text-2xl font-semibold leading-tight">
              {item.name}
            </h3>
            <span className="shrink-0 rounded-pill bg-forest-mist px-3 py-1 text-xs font-bold text-forest">
              {item.volume}
            </span>
          </div>
          <p className="mt-2 text-sm italic text-terracotta">{item.notes}</p>
          <p className="mt-2 text-sm leading-relaxed text-muted">
            {item.description}
          </p>
          <div className="mt-auto flex items-center justify-between gap-3 pt-5">
            <span className="text-xl font-extrabold text-ink">
              {item.price} ₽
            </span>
            <button
              onClick={onToggle}
              className={`flex items-center gap-2 rounded-pill px-5 py-2.5 text-xs font-bold transition-all ${
                added
                  ? 'bg-terracottaSoft text-terracotta'
                  : 'bg-forest text-cream hover:bg-forest-light'
              }`}
            >
              {added ? (
                <>
                  Добавлено <Check size={14} />
                </>
              ) : (
                <>
                  К заказу <Plus size={14} />
                </>
              )}
            </button>
          </div>
        </div>
      </article>
    </Reveal>
  );
}

export function MenuSection({ order, onToggle }: MenuSectionProps) {
  const [active, setActive] = useState<Category | 'all'>('all');
  const visible =
    active === 'all' ? menuItems : menuItems.filter((m) => m.category === active);

  return (
    <section id="menu" className="py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeader
          eyebrow="Меню с фото"
          title={
            <>
              Всё, что мы готовим <span className="italic text-forest">каждое утро</span>
            </>
          }
          subtitle="Кофе на зерне свежей обжарки, завтраки весь день и выпечка из собственной пекарни."
        />

        <Reveal delay={150}>
          <div className="mt-10 flex gap-2.5 overflow-x-auto pb-3 sm:flex-wrap sm:overflow-visible [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActive(cat.id)}
                className={`shrink-0 rounded-pill px-5 py-2.5 text-sm font-bold transition-all ${
                  active === cat.id
                    ? 'bg-forest text-cream shadow-soft'
                    : 'border border-ink/10 bg-white text-ink/70 hover:border-forest hover:text-forest'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </Reveal>

        <div className="mt-8 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((item, i) => (
            <MenuCard
              key={item.id}
              item={item}
              added={order.includes(item.id)}
              onToggle={() => onToggle(item.id)}
              delay={(i % 3) * 100}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

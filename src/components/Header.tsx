import { useState } from 'react';
import { Menu, X, Coffee } from 'lucide-react';

const navItems = [
  { href: '#about', label: 'О кофейне' },
  { href: '#menu', label: 'Меню с фото' },
  { href: '#quiz', label: 'Гид по вкусу' },
  { href: '#atmosphere', label: 'Атмосфера' },
  { href: '#contacts', label: 'Контакты' },
];

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed top-4 left-0 right-0 z-50 px-4 sm:top-6">
      <div className="mx-auto max-w-6xl">
        <div className="glass shadow-glass rounded-pill border border-white/60">
          <div className="flex items-center justify-between gap-4 px-5 py-3 sm:px-7">
            <a href="#top" className="flex items-center gap-2.5">
              <span className="grid h-9 w-9 place-items-center rounded-full bg-forest text-cream">
                <Coffee size={17} strokeWidth={1.8} />
              </span>
              <span className="font-serif text-xl font-semibold tracking-wide text-ink">
                МАРСО <span className="text-terracotta">&amp;</span> ЗЕРНО
              </span>
            </a>

            <nav className="hidden items-center gap-7 lg:flex">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="text-sm font-semibold text-ink/70 transition-colors hover:text-forest"
                >
                  {item.label}
                </a>
              ))}
            </nav>

            <div className="flex items-center gap-2">
              <a
                href="#booking"
                className="hidden rounded-pill bg-forest px-6 py-2.5 text-sm font-bold text-cream shadow-soft transition-all hover:-translate-y-0.5 hover:bg-forest-light sm:inline-flex"
              >
                Забронировать стол
              </a>
              <button
                onClick={() => setOpen(!open)}
                aria-label="Открыть меню"
                className="grid h-10 w-10 place-items-center rounded-full border border-forest/15 text-forest lg:hidden"
              >
                {open ? <X size={20} /> : <Menu size={20} />}
              </button>
            </div>
          </div>

          {open && (
            <div className="border-t border-white/60 px-5 pb-6 pt-2 lg:hidden">
              <nav className="flex flex-col">
                {navItems.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="border-b border-forest/10 py-3.5 font-serif text-2xl text-ink transition-colors active:text-forest"
                  >
                    {item.label}
                  </a>
                ))}
              </nav>
              <a
                href="#booking"
                onClick={() => setOpen(false)}
                className="mt-5 flex justify-center rounded-pill bg-forest px-6 py-3.5 text-sm font-bold text-cream"
              >
                Забронировать стол
              </a>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}

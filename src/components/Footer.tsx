import { Coffee, Instagram, Send, MessageCircle } from 'lucide-react';

const nav = [
  { href: '#about', label: 'О кофейне' },
  { href: '#menu', label: 'Меню с фото' },
  { href: '#quiz', label: 'Гид по вкусу' },
  { href: '#atmosphere', label: 'Атмосфера' },
  { href: '#contacts', label: 'Контакты' },
];

export function Footer() {
  return (
    <footer id="contacts" className="bg-white pt-16 pb-8">
      <div className="mx-auto max-w-6xl px-5">
        <div className="flex flex-col items-center gap-8 border-b border-ink/10 pb-12 text-center">
          <a href="#top" className="flex items-center gap-3">
            <span className="grid h-11 w-11 place-items-center rounded-full bg-forest text-cream">
              <Coffee size={20} strokeWidth={1.8} />
            </span>
            <span className="font-serif text-3xl font-semibold tracking-wide">
              МАРСО <span className="text-terracotta">&amp;</span> ЗЕРНО
            </span>
          </a>
          <nav className="flex flex-wrap justify-center gap-x-8 gap-y-3">
            {nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-sm font-semibold text-muted transition-colors hover:text-forest"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <div className="flex gap-3">
            {[
              { icon: Instagram, href: 'https://instagram.com', label: 'Instagram' },
              { icon: Send, href: 'https://t.me/marsozerno', label: 'Telegram' },
              { icon: MessageCircle, href: 'https://wa.me/74951234567', label: 'WhatsApp' },
            ].map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={label}
                className="grid h-11 w-11 place-items-center rounded-full border border-ink/10 text-forest transition-all hover:-translate-y-0.5 hover:bg-forest hover:text-cream"
              >
                <Icon size={17} />
              </a>
            ))}
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-4 pt-8 text-center sm:flex-row sm:text-left">
          <p className="text-xs text-muted">
            © 2026 Спешелти-кофейня и пекарня «МАРСО & ЗЕРНО». Все права защищены.
          </p>
          <p className="text-xs text-muted">
            Пн–Пт 07:30–22:00 • Сб–Вс 08:00–23:00
          </p>
        </div>
      </div>
    </footer>
  );
}

import { useEffect, useState } from 'react';
import type { MouseEvent } from 'react';
import {
  ChevronRight,
  Coffee,
  Instagram,
  Menu,
  MessageCircle,
  Phone,
  Send,
  X,
} from 'lucide-react';

const navItems = [
  { href: '#about', label: 'О кофейне' },
  { href: '#menu', label: 'Меню с фото' },
  { href: '#quiz', label: 'Гид по вкусу' },
  { href: '#atmosphere', label: 'Атмосфера' },
  { href: '#contacts', label: 'Контакты' },
];

const socials = [
  { icon: Instagram, href: 'https://instagram.com', label: 'Instagram' },
  { icon: Send, href: 'https://t.me/marsozerno', label: 'Telegram' },
  { icon: MessageCircle, href: 'https://wa.me/74951234567', label: 'WhatsApp' },
];

function Logo({ onClick }: { onClick?: (e: MouseEvent<HTMLAnchorElement>) => void }) {
  return (
    <a href="#top" onClick={onClick} className="flex min-w-0 items-center gap-2.5">
      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-forest text-cream">
        <Coffee size={17} strokeWidth={1.8} />
      </span>
      <span className="font-serif text-xl font-semibold tracking-wide text-ink">
        МАРСО <span className="text-terracotta">&amp;</span> ЗЕРНО
      </span>
    </a>
  );
}

export function Header() {
  const [open, setOpen] = useState(false);

  // Lock page scroll while the mobile menu is open, close on Escape and
  // when the viewport grows to the desktop layout.
  useEffect(() => {
    if (!open) return;

    const html = document.documentElement;
    const { body } = document;
    const prevHtmlOverflow = html.style.overflow;
    const prevBodyOverflow = body.style.overflow;
    html.style.overflow = 'hidden';
    body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    const desktop = window.matchMedia('(min-width: 1024px)');
    const onBreakpoint = (e: MediaQueryListEvent) => {
      if (e.matches) setOpen(false);
    };

    window.addEventListener('keydown', onKeyDown);
    desktop.addEventListener('change', onBreakpoint);

    return () => {
      html.style.overflow = prevHtmlOverflow;
      body.style.overflow = prevBodyOverflow;
      window.removeEventListener('keydown', onKeyDown);
      desktop.removeEventListener('change', onBreakpoint);
    };
  }, [open]);

  // Close the menu first so the scroll lock is released, then scroll to the section.
  const handleMenuLink = (e: MouseEvent<HTMLAnchorElement>) => {
    const href = e.currentTarget.getAttribute('href');
    if (!href?.startsWith('#')) {
      setOpen(false);
      return;
    }
    e.preventDefault();
    setOpen(false);
    window.setTimeout(() => {
      if (href === '#top') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
      }
      window.history.pushState(null, '', href);
    }, 0);
  };

  return (
    <header className="fixed top-4 left-0 right-0 z-50 px-4 sm:top-6">
      <div className="mx-auto max-w-6xl">
        <div className="glass shadow-glass rounded-pill border border-white/60">
          <div className="flex items-center justify-between gap-4 px-5 py-3 sm:px-7">
            <Logo />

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

            <div className="flex shrink-0 items-center gap-2">
              <a
                href="#booking"
                className="hidden whitespace-nowrap rounded-pill bg-forest px-6 py-2.5 text-sm font-bold text-cream shadow-soft transition-all hover:-translate-y-0.5 hover:bg-forest-light sm:inline-flex"
              >
                Забронировать стол
              </a>
              <button
                type="button"
                onClick={() => setOpen(true)}
                aria-label="Открыть меню"
                aria-expanded={open}
                aria-controls="mobile-menu"
                className="grid h-10 w-10 place-items-center rounded-full border border-forest/15 text-forest lg:hidden"
              >
                <Menu size={20} />
              </button>
            </div>
          </div>
        </div>
      </div>

      {open && (
        <div className="fixed inset-0 z-[60] lg:hidden">
          {/* Dimmed page behind the card; tapping it closes the menu */}
          <div
            aria-hidden="true"
            onClick={() => setOpen(false)}
            className="mobile-menu-overlay absolute inset-0 bg-ink/55"
          />

          <div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Меню сайта"
            className="mobile-menu-card absolute inset-x-2 top-0 mx-auto flex max-h-[calc(100dvh-1.5rem)] max-w-xl flex-col overflow-y-auto overscroll-contain rounded-b-3xl bg-cream shadow-lift sm:inset-x-4"
          >
            {/* Card header: logo, booking button, close */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-forest/10 px-5 pb-4 pt-5 sm:flex-nowrap">
              <Logo onClick={handleMenuLink} />

              <a
                href="#booking"
                onClick={handleMenuLink}
                className="order-last flex w-full justify-center whitespace-nowrap rounded-pill bg-forest px-5 py-3 text-sm font-bold text-cream shadow-soft transition-colors hover:bg-forest-light sm:order-none sm:ml-auto sm:w-auto sm:py-2.5"
              >
                Забронировать стол
              </a>

              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Закрыть меню"
                autoFocus
                className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-forest/15 text-forest transition-colors hover:bg-forest/5"
              >
                <X size={20} />
              </button>
            </div>

            {/* Navigation */}
            <nav className="flex flex-col divide-y divide-forest/10 px-5">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={handleMenuLink}
                  className="group flex items-center justify-between gap-4 py-3.5 font-serif text-2xl text-ink transition-colors active:text-forest"
                >
                  {item.label}
                  <ChevronRight
                    size={20}
                    strokeWidth={1.8}
                    className="shrink-0 text-forest/50 transition-transform group-hover:translate-x-0.5 group-active:translate-x-0.5"
                  />
                </a>
              ))}
            </nav>

            {/* Footer: socials and phone */}
            <div className="mt-1 flex items-center justify-between gap-3 border-t border-forest/10 px-5 pb-5 pt-4">
              <div className="flex gap-2">
                {socials.map(({ icon: Icon, href, label }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={label}
                    className="grid h-10 w-10 place-items-center rounded-full border border-forest/15 text-forest transition-colors hover:bg-forest hover:text-cream"
                  >
                    <Icon size={17} />
                  </a>
                ))}
              </div>
              <a
                href="tel:+74951234567"
                className="flex items-center gap-2 whitespace-nowrap text-sm font-bold text-forest"
              >
                <Phone size={16} />
                +7 (495) 123-45-67
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

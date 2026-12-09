import { useState, useMemo } from 'react';
import { ShoppingBasket, X } from 'lucide-react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Marquee } from './components/Marquee';
import { AboutSection } from './components/AboutSection';
import { MenuSection } from './components/MenuSection';
import { QuizSection } from './components/QuizSection';
import { BentoSection } from './components/BentoSection';
import { BookingSection } from './components/BookingSection';
import { Footer } from './components/Footer';
import { menuItems } from './data/menu';

export default function App() {
  const [order, setOrder] = useState<string[]>([]);

  const toggle = (id: string) =>
    setOrder((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id],
    );

  const total = useMemo(
    () =>
      order.reduce(
        (sum, id) => sum + (menuItems.find((m) => m.id === id)?.price ?? 0),
        0,
      ),
    [order],
  );

  return (
    <div className="min-h-screen overflow-x-clip">
      <Header />
      <main>
        <Hero />
        <Marquee />
        <AboutSection />
        <MenuSection order={order} onToggle={toggle} />
        <QuizSection />
        <BentoSection />
        <BookingSection />
      </main>
      <Footer />

      {order.length > 0 && (
        <div className="fixed inset-x-4 bottom-4 z-40 mx-auto flex max-w-xl items-center justify-between gap-4 rounded-pill bg-forest px-6 py-4 text-cream shadow-lift sm:inset-x-auto sm:right-8">
          <div className="flex items-center gap-3">
            <ShoppingBasket size={18} className="shrink-0 text-terracotta" />
            <p className="text-sm font-bold">
              Предзаказ: {order.length}{' '}
              {order.length === 1 ? 'позиция' : order.length < 5 ? 'позиции' : 'позиций'}{' '}
              <span className="text-terracotta">· {total} ₽</span>
            </p>
          </div>
          <button
            onClick={() => setOrder([])}
            aria-label="Очистить предзаказ"
            className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-white/10 transition-colors hover:bg-white/20"
          >
            <X size={15} />
          </button>
        </div>
      )}
    </div>
  );
}

const phrases = [
  'СВЕЖАЯ ОБЖАРКА КАЖДУЮ НЕДЕЛЮ',
  'РЕМИСЛЕННЫЕ КРУАССАНЫ С 7:30',
  'СПЕШЕЛТИ АРАБИКА 88+ БАЛЛОВ',
  'УЮТНАЯ ВЕРАНДА И WI-FI',
];

export function Marquee() {
  const row = [...phrases, ...phrases];
  return (
    <div className="overflow-hidden bg-forest py-5">
      <div className="animate-marquee flex w-max items-center">
        {[0, 1].map((half) => (
          <div key={half} className="flex shrink-0 items-center">
            {row.map((phrase, i) => (
              <span
                key={`${half}-${i}`}
                className="flex items-center gap-8 whitespace-nowrap px-8 font-serif text-lg italic tracking-wide text-cream sm:text-xl"
              >
                {phrase}
                <span className="text-terracotta">•</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

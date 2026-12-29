import {useEffect, useState} from 'react';
import {ChevronLeft, ChevronRight, X} from 'lucide-react';
import {ADVENTURES} from '../data/portfolio';
import {useScrollReveal} from '../hooks/useScrollReveal';
import {SafeImage} from './SafeImage';

export function Adventures() {
  const {ref, isVisible} = useScrollReveal();
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  useEffect(() => {
    if (activeIndex === null) {
      return;
    }

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActiveIndex(null);
      } else if (event.key === 'ArrowRight') {
        setActiveIndex((prev) =>
          prev === null ? null : (prev + 1) % ADVENTURES.length
        );
      } else if (event.key === 'ArrowLeft') {
        setActiveIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + ADVENTURES.length) % ADVENTURES.length
        );
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeIndex]);

  const activeItem = activeIndex !== null ? ADVENTURES[activeIndex] : null;

  return (
    <section
      id="adventures"
      className="border-t border-[#D8DED9] bg-[#F7F8F6] py-20 sm:py-28 dark:border-[#262E2A] dark:bg-[#0E1110]"
    >
      <div
        ref={ref}
        className={`mx-auto max-w-6xl px-5 sm:px-8 reveal-item ${
          isVisible ? 'is-visible' : ''
        }`}
      >
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="font-mono text-xs tracking-wider text-[#2A5238] dark:text-[#6B9E7A]">
              05. Adventures
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-medium tracking-tight text-[#161B18] dark:text-[#F1F4F2]">
              Beyond the Screen
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-[#4E5A53] dark:text-[#A1ABA5]">
              A quiet visual journal inspired by Himalayan trails, misty pine
              forests, and high-altitude stillness. Entries below are curated
              editable placeholders ready for personal trekking photos and notes.
            </p>
          </div>
          <p className="font-mono text-xs text-[#4E5A53] whitespace-nowrap shrink-0 dark:text-[#8A968F]">
            Click any frame to expand
          </p>
        </div>

        {/* Asymmetric editorial photography layout */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-12 md:items-stretch">
          {ADVENTURES.map((item, index) => {
            const colClass =
              index === 1
                ? 'md:col-span-6'
                : 'md:col-span-3';
            return (
              <figure
                key={item.id}
                className={`group flex flex-col overflow-hidden rounded-xl border border-[#D8DED9] bg-[#FFFFFF] dark:border-[#262E2A] dark:bg-[#161B19] ${colClass}`}
              >
                <button
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  aria-label={`Open ${item.title} photograph`}
                  className="relative block h-72 w-full overflow-hidden bg-[#161B19] text-left cursor-pointer sm:h-80 md:h-[360px] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#4A7C59]"
                >
                  <SafeImage
                    src={item.image}
                    alt={item.imageAlt}
                    fallbackTitle={item.title}
                    className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#0E1110]/70 via-transparent to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-95"
                  />
                  <span className="absolute bottom-4 left-4 right-4 text-xs font-medium text-[#F1F4F2]">
                    {item.title}
                  </span>
                </button>

                <figcaption className="flex flex-1 flex-col p-5">
                  <p className="text-[11px] font-medium tracking-wide text-[#2A5238] dark:text-[#6B9E7A]">
                    {item.subtitle}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-[#4E5A53] dark:text-[#A1ABA5]">
                    {item.caption}
                  </p>
                </figcaption>
              </figure>
            );
          })}
        </div>
      </div>

      {/* Fullscreen Lightbox */}
      {activeItem && activeIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#0A0D0C]/95 p-4 sm:p-8"
          onClick={() => setActiveIndex(null)}
        >
          <button
            type="button"
            onClick={() => setActiveIndex(null)}
            aria-label="Close gallery viewer"
            className="absolute right-5 top-5 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#F1F4F2]/25 text-[#F1F4F2] cursor-pointer transition-colors hover:bg-[#F1F4F2]/10"
          >
            <X className="h-5 w-5" strokeWidth={1.75} />
          </button>

          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              setActiveIndex(
                (activeIndex - 1 + ADVENTURES.length) % ADVENTURES.length
              );
            }}
            aria-label="Previous photograph"
            className="absolute left-3 top-1/2 z-10 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#F1F4F2]/20 bg-[#0E1110]/60 text-[#F1F4F2] cursor-pointer transition-colors hover:bg-[#F1F4F2]/15 sm:left-6"
          >
            <ChevronLeft className="h-5 w-5" strokeWidth={1.75} />
          </button>

          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              setActiveIndex((activeIndex + 1) % ADVENTURES.length);
            }}
            aria-label="Next photograph"
            className="absolute right-3 top-1/2 z-10 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#F1F4F2]/20 bg-[#0E1110]/60 text-[#F1F4F2] cursor-pointer transition-colors hover:bg-[#F1F4F2]/15 sm:right-6"
          >
            <ChevronRight className="h-5 w-5" strokeWidth={1.75} />
          </button>

          <div
            className="flex max-h-[82vh] w-full max-w-4xl flex-col items-center"
            onClick={(event) => event.stopPropagation()}
          >
            <img
              src={activeItem.image}
              alt={activeItem.imageAlt}
              referrerPolicy="no-referrer"
              className="max-h-[65vh] w-auto rounded-lg object-contain"
            />
            <div className="mt-5 max-w-xl text-center">
              <p className="font-mono text-xs tabular-nums text-[#8FA196]">
                {String(activeIndex + 1).padStart(2, '0')} /{' '}
                {String(ADVENTURES.length).padStart(2, '0')} ·{' '}
                {activeItem.subtitle}
              </p>
              <h3 className="mt-2 font-display text-2xl font-medium text-[#F1F4F2]">
                {activeItem.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#C4CDC7]">
                {activeItem.caption}
              </p>
              <p className="mt-2 text-xs text-[#7F8E85]">
                {activeItem.editableHint}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

import {useEffect, useRef} from 'react';
import {ArrowDown, ArrowRight, MapPin} from 'lucide-react';
import {SITE_PROFILE} from '../data/portfolio';
import {SafeImage} from './SafeImage';

export function Hero() {
  const imageWrapRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReduced) {
      return;
    }

    let rafId = 0;
    const updateParallax = () => {
      const node = imageWrapRef.current;
      if (node) {
        const y = Math.min(window.scrollY * 0.22, 160);
        node.style.transform = `translate3d(0, ${y}px, 0) scale(1.06)`;
      }
      rafId = 0;
    };

    const handleScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateParallax);
      }
    };

    window.addEventListener('scroll', handleScroll, {passive: true});
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (rafId) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, []);

  return (
    <section
      id="home"
      className="relative flex min-h-[100svh] w-full items-center overflow-hidden bg-[#0E1110] text-[#F1F4F2]"
    >
      {/* Full-bleed Himalayan mountain photography with subtle scroll parallax */}
      <div
        ref={imageWrapRef}
        className="pointer-events-none absolute inset-0 scale-[1.06] will-change-transform"
        aria-hidden="true"
      >
        <SafeImage
          src={SITE_PROFILE.heroImage}
          alt={SITE_PROFILE.heroImageAlt}
          loading="eager"
          decoding="sync"
          fetchPriority="high"
          className="h-full w-full object-cover object-center"
        />
      </div>

      {/* Measured atmospheric scrim for crisp WCAG AA contrast */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#0E1110]/70 via-[#0E1110]/48 to-[#0E1110]/92"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0E1110]/80 via-[#0E1110]/40 to-transparent"
      />

      {/* Main editorial hero content */}
      <div className="relative z-10 mx-auto w-full max-w-6xl px-5 pt-24 pb-24 sm:px-8">
        <div className="max-w-2xl">
          {/* Unboxed location kicker */}
          <p className="mb-6 flex items-center gap-2 text-xs sm:text-[13px] font-medium tracking-wide text-[#DCE3DF]/90">
            <MapPin className="h-3.5 w-3.5 shrink-0 text-[#7DB08D]" strokeWidth={1.75} />
            <span>{SITE_PROFILE.locationLabel}</span>
          </p>

          <h1
            className="font-display font-medium tracking-[-0.025em] text-[#FFFFFF]"
            style={{fontSize: 'clamp(2.5rem, 5.2vw, 4.35rem)', lineHeight: 1.08}}
          >
            {SITE_PROFILE.heroHeading}
          </h1>

          <p className="mt-5 max-w-xl text-lg sm:text-xl font-normal leading-relaxed text-[#E7ECE9]">
            {SITE_PROFILE.heroSubtitle}
          </p>

          <p className="mt-3 max-w-lg text-[15px] leading-relaxed text-[#C4CDC7]">
            {SITE_PROFILE.heroSupporting}
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#projects"
              className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-md bg-[#2F573C] px-6 py-3 text-sm font-medium text-[#FFFFFF] whitespace-nowrap shrink-0 transition-all duration-200 hover:bg-[#3A6B4A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7DB08D]"
            >
              <span>Explore My Work</span>
              <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
            </a>

            <a
              href="#contact"
              className="inline-flex min-h-[46px] items-center justify-center rounded-md border border-[#F1F4F2]/35 bg-[#0E1110]/30 px-6 py-3 text-sm font-medium text-[#F1F4F2] whitespace-nowrap shrink-0 backdrop-blur-[2px] transition-all duration-200 hover:border-[#F1F4F2]/70 hover:bg-[#F1F4F2]/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7DB08D]"
            >
              Let&apos;s Connect
            </a>
          </div>
        </div>
      </div>

      {/* Subtle scroll-down indicator */}
      <a
        href="#about"
        aria-label="Scroll to About section"
        className="absolute bottom-7 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2 text-[11px] font-medium tracking-[0.14em] text-[#DCE3DF]/75 transition-colors hover:text-[#FFFFFF]"
      >
        <span className="uppercase">Scroll</span>
        <ArrowDown
          className="h-4 w-4 animate-gentle-drift"
          strokeWidth={1.5}
        />
      </a>
    </section>
  );
}

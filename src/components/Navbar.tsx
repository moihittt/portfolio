import {useEffect, useState} from 'react';
import {Menu, Moon, Sun, X} from 'lucide-react';
import {NAV_ITEMS, SITE_PROFILE} from '../data/portfolio';
import type {Theme} from '../hooks/useTheme';

interface NavbarProps {
  theme: Theme;
  onToggleTheme: () => void;
}

export function Navbar({theme, onToggleTheme}: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeId, setActiveId] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 48);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, {passive: true});
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const sectionIds = NAV_ITEMS.map((item) => item.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (!elements.length || typeof IntersectionObserver === 'undefined') {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      {rootMargin: '-28% 0px -55% 0px', threshold: [0.1, 0.35, 0.6]}
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const isOverHero = !scrolled && !mobileOpen;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        isOverHero
          ? 'border-b border-transparent bg-transparent text-[#F1F4F2]'
          : 'border-b border-[#D8DED9] bg-[#F7F8F6]/92 text-[#161B18] backdrop-blur-md dark:border-[#262E2A] dark:bg-[#0E1110]/90 dark:text-[#F1F4F2]'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-5 sm:px-8">
        {/* Zone 1: Single-element brand wordmark */}
        <a
          href="#home"
          onClick={() => setMobileOpen(false)}
          className="font-display text-lg font-medium tracking-tight whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#4A7C59]"
        >
          {SITE_PROFILE.shortMark}
        </a>

        {/* Zone 2: Clean single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-6"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                className={`relative py-1 text-[13px] font-medium whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#4A7C59] ${
                  isOverHero
                    ? isActive
                      ? 'text-[#FFFFFF]'
                      : 'text-[#E3E8E5]/80 hover:text-[#FFFFFF]'
                    : isActive
                      ? 'text-[#2A5238] dark:text-[#6B9E7A]'
                      : 'text-[#4E5A53] hover:text-[#161B18] dark:text-[#A1ABA5] dark:hover:text-[#F1F4F2]'
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 -bottom-0.5 h-px origin-left transition-transform duration-200 ${
                    isOverHero
                      ? 'bg-[#FFFFFF]'
                      : 'bg-[#2A5238] dark:bg-[#6B9E7A]'
                  } ${isActive ? 'scale-x-100' : 'scale-x-0'}`}
                />
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Theme toggle & mobile menu control */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={
              theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'
            }
            title={
              theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'
            }
            className={`inline-flex h-10 w-10 items-center justify-center rounded-full border transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4A7C59] ${
              isOverHero
                ? 'border-[#F1F4F2]/25 text-[#F1F4F2] hover:bg-[#F1F4F2]/10'
                : 'border-[#D8DED9] text-[#161B18] hover:bg-[#EEF1EE] dark:border-[#262E2A] dark:text-[#F1F4F2] dark:hover:bg-[#1B221F]'
            }`}
          >
            {theme === 'dark' ? (
              <Sun className="h-[17px] w-[17px]" strokeWidth={1.75} />
            ) : (
              <Moon className="h-[17px] w-[17px]" strokeWidth={1.75} />
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            className={`inline-flex lg:hidden h-10 w-10 items-center justify-center rounded-full border transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4A7C59] ${
              isOverHero
                ? 'border-[#F1F4F2]/25 text-[#F1F4F2] hover:bg-[#F1F4F2]/10'
                : 'border-[#D8DED9] text-[#161B18] hover:bg-[#EEF1EE] dark:border-[#262E2A] dark:text-[#F1F4F2] dark:hover:bg-[#1B221F]'
            }`}
          >
            {mobileOpen ? (
              <X className="h-[18px] w-[18px]" strokeWidth={1.75} />
            ) : (
              <Menu className="h-[18px] w-[18px]" strokeWidth={1.75} />
            )}
          </button>
        </div>
      </div>

      {/* Responsive Mobile Navigation Drawer */}
      <div
        id="mobile-navigation"
        className={`lg:hidden overflow-hidden transition-all duration-300 ${
          mobileOpen ? 'max-h-[420px] opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <nav
          aria-label="Mobile navigation"
          className="border-t border-[#D8DED9] bg-[#F7F8F6] px-5 py-4 dark:border-[#262E2A] dark:bg-[#0E1110]"
        >
          <ul className="flex flex-col divide-y divide-[#D8DED9]/70 dark:divide-[#262E2A]/80">
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={`flex min-h-[44px] items-center justify-between text-sm font-medium transition-colors ${
                      isActive
                        ? 'text-[#2A5238] dark:text-[#6B9E7A]'
                        : 'text-[#313B35] hover:text-[#161B18] dark:text-[#C4CDC7] dark:hover:text-[#F1F4F2]'
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive && (
                      <span className="font-mono text-[11px] opacity-75">
                        Current
                      </span>
                    )}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </header>
  );
}

import {ArrowUp} from 'lucide-react';
import {SITE_PROFILE} from '../data/portfolio';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[#D8DED9] bg-[#F7F8F6] py-8 dark:border-[#262E2A] dark:bg-[#0E1110]">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-5 sm:flex-row sm:items-center sm:px-8">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#4E5A53] dark:text-[#98A39C]">
          <span className="font-medium text-[#161B18] dark:text-[#F1F4F2]">
            {SITE_PROFILE.name}
          </span>
          <span aria-hidden="true">·</span>
          <span>Jaipur, India</span>
          <span aria-hidden="true">·</span>
          <span className="font-mono tabular-nums">© {year}</span>
        </div>

        <a
          href="#home"
          className="inline-flex min-h-[38px] items-center gap-1.5 text-xs font-medium text-[#4E5A53] whitespace-nowrap shrink-0 transition-colors hover:text-[#2A5238] dark:text-[#98A39C] dark:hover:text-[#6B9E7A]"
        >
          <span>Back to Top</span>
          <ArrowUp className="h-3.5 w-3.5" strokeWidth={1.75} />
        </a>
      </div>
    </footer>
  );
}

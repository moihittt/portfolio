import {Award} from 'lucide-react';
import {CERTIFICATIONS, EXPERIENCE} from '../data/portfolio';
import {useScrollReveal} from '../hooks/useScrollReveal';

export function Experience() {
  const {ref, isVisible} = useScrollReveal();

  return (
    <section
      id="experience"
      className="border-t border-[#D8DED9] bg-[#EEF1EE] py-20 sm:py-28 dark:border-[#262E2A] dark:bg-[#121614]"
    >
      <div
        ref={ref}
        className={`mx-auto max-w-6xl px-5 sm:px-8 reveal-item ${
          isVisible ? 'is-visible' : ''
        }`}
      >
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Experience / Training */}
          <div className="lg:col-span-7">
            <p className="font-mono text-xs tracking-wider text-[#2A5238] dark:text-[#6B9E7A]">
              04. Experience
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-medium tracking-tight text-[#161B18] dark:text-[#F1F4F2]">
              Training &amp; Practice
            </h2>

            <div className="mt-8 divide-y divide-[#D8DED9] border-t border-b border-[#D8DED9] dark:divide-[#262E2A] dark:border-[#262E2A]">
              {EXPERIENCE.map((item) => (
                <article key={item.organization} className="py-7">
                  <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
                    <h3 className="font-display text-xl sm:text-2xl font-medium text-[#161B18] dark:text-[#F1F4F2]">
                      {item.organization}
                    </h3>
                    <span className="font-mono text-xs text-[#2A5238] whitespace-nowrap shrink-0 dark:text-[#6B9E7A]">
                      {item.period}
                    </span>
                  </div>

                  <p className="mt-1.5 text-sm font-medium text-[#313B35] dark:text-[#CBD3CE]">
                    {item.role}
                    <span
                      aria-hidden="true"
                      className="mx-2 text-[#8A968F] dark:text-[#55615A]"
                    >
                      ·
                    </span>
                    <span className="font-normal text-[#4E5A53] dark:text-[#A1ABA5]">
                      {item.location}
                    </span>
                  </p>

                  <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-[#4E5A53] dark:text-[#A1ABA5]">
                    {item.description}
                  </p>

                  <p className="mt-4 text-xs text-[#4E5A53] dark:text-[#98A39C]">
                    {item.focusAreas.join(' · ')}
                  </p>
                </article>
              ))}
            </div>
          </div>

          {/* Certifications */}
          <div className="lg:col-span-5">
            <p className="font-mono text-xs tracking-wider text-[#2A5238] dark:text-[#6B9E7A]">
              Credentials
            </p>
            <h2 className="mt-2 font-display text-3xl font-medium tracking-tight text-[#161B18] dark:text-[#F1F4F2]">
              Certifications
            </h2>

            <ul className="mt-8 divide-y divide-[#D8DED9] border-t border-b border-[#D8DED9] dark:divide-[#262E2A] dark:border-[#262E2A]">
              {CERTIFICATIONS.map((cert) => (
                <li
                  key={`${cert.issuer}-${cert.title}`}
                  className="flex items-start justify-between gap-4 py-6"
                >
                  <div className="flex items-start gap-3.5">
                    <Award
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#2A5238] dark:text-[#6B9E7A]"
                      strokeWidth={1.75}
                    />
                    <div>
                      <h3 className="text-[15px] font-semibold leading-snug text-[#161B18] dark:text-[#F1F4F2]">
                        {cert.title}
                      </h3>
                      <p className="mt-1 text-sm text-[#4E5A53] dark:text-[#A1ABA5]">
                        {cert.issuer}
                      </p>
                    </div>
                  </div>
                  <span className="font-mono text-xs tabular-nums text-[#2A5238] whitespace-nowrap shrink-0 dark:text-[#6B9E7A]">
                    {cert.year}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

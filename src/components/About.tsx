import {FileText} from 'lucide-react';
import {ABOUT_CONTENT, EDUCATION, SITE_PROFILE} from '../data/portfolio';
import {useScrollReveal} from '../hooks/useScrollReveal';

export function About() {
  const {ref, isVisible} = useScrollReveal();

  return (
    <section
      id="about"
      className="border-t border-[#D8DED9] bg-[#F7F8F6] py-20 sm:py-28 dark:border-[#262E2A] dark:bg-[#0E1110]"
    >
      <div
        ref={ref}
        className={`mx-auto max-w-6xl px-5 sm:px-8 reveal-item ${
          isVisible ? 'is-visible' : ''
        }`}
      >
        <div className="mb-12 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-xs tracking-wider text-[#2A5238] dark:text-[#6B9E7A]">
              01. About
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-medium tracking-tight text-[#161B18] dark:text-[#F1F4F2]">
              Grounded in fundamentals, curious about what&apos;s next.
            </h2>
          </div>

          <a
            href={SITE_PROFILE.resumePath}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[42px] w-fit items-center gap-2 rounded-md border border-[#D8DED9] px-4 py-2 text-xs font-medium text-[#161B18] whitespace-nowrap shrink-0 transition-colors hover:border-[#2A5238] hover:text-[#2A5238] dark:border-[#262E2A] dark:text-[#E2E8E4] dark:hover:border-[#6B9E7A] dark:hover:text-[#6B9E7A]"
          >
            <FileText className="h-3.5 w-3.5" strokeWidth={1.75} />
            <span>View Resume (PDF)</span>
          </a>
        </div>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left column: Narrative */}
          <div className="lg:col-span-7 space-y-5">
            <p className="text-lg leading-relaxed text-[#222925] dark:text-[#E4EAE6]">
              {ABOUT_CONTENT.lead}
            </p>
            {ABOUT_CONTENT.paragraphs.map((paragraph, index) => (
              <p
                key={index}
                className="text-[15px] leading-[1.75] text-[#4E5A53] dark:text-[#A1ABA5]"
              >
                {paragraph}
              </p>
            ))}

            <div className="border-t border-[#D8DED9] pt-6 dark:border-[#262E2A]">
              <p className="text-xs font-medium tracking-wide text-[#4E5A53] dark:text-[#A1ABA5]">
                Core Strengths
              </p>
              <p className="mt-2.5 text-sm leading-relaxed text-[#222925] dark:text-[#D5DDD8]">
                {ABOUT_CONTENT.softSkills.map((skill, index) => (
                  <span key={skill}>
                    {skill}
                    {index < ABOUT_CONTENT.softSkills.length - 1 && (
                      <span
                        aria-hidden="true"
                        className="mx-2.5 text-[#8A968F] dark:text-[#55615A]"
                      >
                        ·
                      </span>
                    )}
                  </span>
                ))}
              </p>
            </div>
          </div>

          {/* Right column: Education timeline */}
          <div className="lg:col-span-5">
            <h3 className="font-display text-xl font-medium text-[#161B18] dark:text-[#F1F4F2]">
              Education
            </h3>
            <ol className="mt-5 divide-y divide-[#D8DED9] border-t border-b border-[#D8DED9] dark:divide-[#262E2A] dark:border-[#262E2A]">
              {EDUCATION.map((item) => (
                <li key={item.degree} className="py-5">
                  <div className="flex items-baseline justify-between gap-4">
                    <h4 className="text-[15px] font-semibold text-[#161B18] dark:text-[#F1F4F2]">
                      {item.degree}
                    </h4>
                    <span className="font-mono text-xs tabular-nums text-[#2A5238] whitespace-nowrap shrink-0 dark:text-[#6B9E7A]">
                      {item.period}
                    </span>
                  </div>
                  <p className="mt-1.5 text-sm text-[#4E5A53] dark:text-[#A1ABA5]">
                    {item.institution}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}

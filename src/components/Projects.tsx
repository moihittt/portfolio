import {useEffect, useState} from 'react';
import {ArrowUpRight, ExternalLink, Github, X} from 'lucide-react';
import {PROJECTS, type ProjectItem} from '../data/portfolio';
import {useScrollReveal} from '../hooks/useScrollReveal';
import {SafeImage} from './SafeImage';

export function Projects() {
  const {ref, isVisible} = useScrollReveal();
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );
  const [repoNoticeId, setRepoNoticeId] = useState<string | null>(null);

  useEffect(() => {
    if (!selectedProject) {
      return;
    }
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedProject(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedProject]);

  return (
    <section
      id="projects"
      className="border-t border-[#D8DED9] bg-[#F7F8F6] py-20 sm:py-28 dark:border-[#262E2A] dark:bg-[#0E1110]"
    >
      <div
        ref={ref}
        className={`mx-auto max-w-6xl px-5 sm:px-8 reveal-item ${
          isVisible ? 'is-visible' : ''
        }`}
      >
        <div className="max-w-2xl">
          <p className="font-mono text-xs tracking-wider text-[#2A5238] dark:text-[#6B9E7A]">
            03. Projects
          </p>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl font-medium tracking-tight text-[#161B18] dark:text-[#F1F4F2]">
            Selected Work
          </h2>
          <p className="mt-3 text-[15px] leading-relaxed text-[#4E5A53] dark:text-[#A1ABA5]">
            Focused builds combining Python, SQL, and applied AI concepts to
            solve practical planning and record-management problems.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-2">
          {PROJECTS.map((project) => {
            const hasGithub = Boolean(project.githubUrl.trim());
            const hasLiveDemo = Boolean(project.liveDemoUrl.trim());
            const showNotice = repoNoticeId === project.id;

            return (
              <article
                key={project.id}
                className="group flex h-full flex-col overflow-hidden rounded-xl border border-[#D8DED9] bg-[#FFFFFF] transition-all duration-300 hover:-translate-y-1 hover:border-[#2A5238]/60 dark:border-[#262E2A] dark:bg-[#161B19] dark:hover:border-[#6B9E7A]/60"
              >
                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  aria-label={`View details for ${project.title}`}
                  className="relative block aspect-[4/3] w-full overflow-hidden bg-[#161B19] text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#4A7C59]"
                >
                  <SafeImage
                    src={project.image}
                    alt={project.imageAlt}
                    fallbackTitle={project.title}
                    className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#0E1110]/55 via-transparent to-transparent"
                  />
                  <span className="absolute bottom-4 left-5 font-mono text-xs tabular-nums text-[#F1F4F2]/90">
                    {project.index}
                  </span>
                </button>

                <div className="flex flex-1 flex-col p-6 sm:p-7">
                  {/* Unboxed quiet metadata row */}
                  <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#4E5A53] dark:text-[#A1ABA5]">
                    <span className="font-medium text-[#2A5238] dark:text-[#6B9E7A]">
                      {project.status}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{project.technologies.join(' · ')}</span>
                  </div>

                  <h3 className="mt-3 font-display text-2xl font-medium tracking-tight text-[#161B18] dark:text-[#F1F4F2]">
                    {project.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-[#4E5A53] dark:text-[#A1ABA5]">
                    {project.summary}
                  </p>

                  <ul className="mt-5 space-y-2 border-t border-[#D8DED9] pt-5 text-sm text-[#313B35] dark:border-[#262E2A] dark:text-[#C8D0CB]">
                    {project.highlights.map((highlight, idx) => (
                      <li key={idx} className="flex items-start gap-2.5">
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#2A5238] dark:bg-[#6B9E7A]"
                        />
                        <span className="leading-relaxed">{highlight}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-auto pt-7">
                    <div className="flex flex-wrap items-center gap-3">
                      {hasGithub ? (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[40px] items-center gap-2 rounded-md border border-[#D8DED9] px-4 py-2 text-xs font-medium text-[#161B18] whitespace-nowrap shrink-0 transition-colors hover:border-[#2A5238] hover:text-[#2A5238] dark:border-[#262E2A] dark:text-[#F1F4F2] dark:hover:border-[#6B9E7A] dark:hover:text-[#6B9E7A]"
                        >
                          <Github className="h-3.5 w-3.5" strokeWidth={1.75} />
                          <span>GitHub</span>
                        </a>
                      ) : (
                        <button
                          type="button"
                          onClick={() =>
                            setRepoNoticeId((prev) =>
                              prev === project.id ? null : project.id
                            )
                          }
                          className="inline-flex min-h-[40px] items-center gap-2 rounded-md border border-[#D8DED9] px-4 py-2 text-xs font-medium text-[#313B35] whitespace-nowrap shrink-0 cursor-pointer transition-colors hover:border-[#2A5238] hover:text-[#2A5238] dark:border-[#262E2A] dark:text-[#D0D8D3] dark:hover:border-[#6B9E7A] dark:hover:text-[#6B9E7A]"
                        >
                          <Github className="h-3.5 w-3.5" strokeWidth={1.75} />
                          <span>GitHub</span>
                        </button>
                      )}

                      {hasLiveDemo && (
                        <a
                          href={project.liveDemoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[40px] items-center gap-2 rounded-md bg-[#2A5238] px-4 py-2 text-xs font-medium text-[#FFFFFF] whitespace-nowrap shrink-0 transition-colors hover:bg-[#21422C] dark:bg-[#2F573C] dark:hover:bg-[#3A6B4A]"
                        >
                          <span>Live Demo</span>
                          <ExternalLink
                            className="h-3.5 w-3.5"
                            strokeWidth={1.75}
                          />
                        </a>
                      )}

                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="ml-auto inline-flex min-h-[40px] items-center gap-1.5 text-xs font-medium text-[#2A5238] whitespace-nowrap shrink-0 cursor-pointer transition-colors hover:underline dark:text-[#6B9E7A]"
                      >
                        <span>Read Overview</span>
                        <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.75} />
                      </button>
                    </div>

                    {showNotice && !hasGithub && (
                      <p className="mt-3 text-xs leading-relaxed text-[#4E5A53] dark:text-[#A1ABA5]">
                        Repository link not published yet. Add the real URL in{' '}
                        <span className="font-mono text-[#161B18] dark:text-[#E2E8E4]">
                          src/data/portfolio.ts
                        </span>{' '}
                        to activate this button.
                      </p>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Unobstructed Project Overview Modal */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0E1110]/80 p-4 backdrop-blur-sm sm:p-6"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-xl border border-[#D8DED9] bg-[#F7F8F6] text-[#161B18] shadow-2xl dark:border-[#262E2A] dark:bg-[#141917] dark:text-[#F1F4F2]"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedProject(null)}
              aria-label="Close project overview"
              className="absolute right-4 top-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#0E1110]/65 text-[#F1F4F2] transition-colors cursor-pointer hover:bg-[#0E1110]"
            >
              <X className="h-4 w-4" strokeWidth={1.75} />
            </button>

            <div className="aspect-[16/9] w-full overflow-hidden bg-[#161B19]">
              <SafeImage
                src={selectedProject.image}
                alt={selectedProject.imageAlt}
                fallbackTitle={selectedProject.title}
                className="h-full w-full object-cover"
              />
            </div>

            <div className="p-6 sm:p-8">
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#4E5A53] dark:text-[#A1ABA5]">
                <span className="font-mono tabular-nums">
                  {selectedProject.index}
                </span>
                <span aria-hidden="true">·</span>
                <span className="font-medium text-[#2A5238] dark:text-[#6B9E7A]">
                  {selectedProject.status}
                </span>
                <span aria-hidden="true">·</span>
                <span>{selectedProject.technologies.join(' · ')}</span>
              </div>

              <h3
                id="project-modal-title"
                className="mt-3 font-display text-2xl sm:text-3xl font-medium"
              >
                {selectedProject.title}
              </h3>

              <p className="mt-4 text-[15px] leading-relaxed text-[#4E5A53] dark:text-[#B5BFB9]">
                {selectedProject.summary}
              </p>

              <div className="mt-6 border-t border-[#D8DED9] pt-6 dark:border-[#262E2A]">
                <h4 className="text-xs font-medium tracking-wide text-[#4E5A53] dark:text-[#A1ABA5]">
                  Key Scope &amp; Features
                </h4>
                <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-[#222925] dark:text-[#D9E0DC]">
                  {selectedProject.highlights.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#2A5238] dark:bg-[#6B9E7A]"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-7 flex flex-wrap items-center justify-end gap-3 border-t border-[#D8DED9] pt-5 dark:border-[#262E2A]">
                {selectedProject.githubUrl.trim() && (
                  <a
                    href={selectedProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[40px] items-center gap-2 rounded-md border border-[#D8DED9] px-4 py-2 text-xs font-medium text-[#161B18] dark:border-[#262E2A] dark:text-[#F1F4F2]"
                  >
                    <Github className="h-3.5 w-3.5" strokeWidth={1.75} />
                    <span>GitHub</span>
                  </a>
                )}
                {selectedProject.liveDemoUrl.trim() && (
                  <a
                    href={selectedProject.liveDemoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[40px] items-center gap-2 rounded-md bg-[#2A5238] px-4 py-2 text-xs font-medium text-[#FFFFFF]"
                  >
                    <span>Live Demo</span>
                    <ExternalLink className="h-3.5 w-3.5" strokeWidth={1.75} />
                  </a>
                )}
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  className="inline-flex min-h-[40px] items-center rounded-md border border-[#D8DED9] px-4 py-2 text-xs font-medium text-[#161B18] cursor-pointer transition-colors hover:bg-[#EEF1EE] dark:border-[#262E2A] dark:text-[#F1F4F2] dark:hover:bg-[#1E2622]"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

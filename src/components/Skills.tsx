import {useState} from 'react';
import {
  SKILL_CATEGORIES,
  SKILLS,
  type SkillCategoryKey,
} from '../data/portfolio';
import {useScrollReveal} from '../hooks/useScrollReveal';

export function Skills() {
  const [selectedCategory, setSelectedCategory] = useState<
    SkillCategoryKey | 'all'
  >('all');
  const [activeSkillName, setActiveSkillName] = useState<string | null>(null);
  const {ref, isVisible} = useScrollReveal();

  const filteredSkills =
    selectedCategory === 'all'
      ? SKILLS
      : SKILLS.filter((skill) => skill.category === selectedCategory);

  return (
    <section
      id="skills"
      className="border-t border-[#D8DED9] bg-[#EEF1EE] py-20 sm:py-28 dark:border-[#262E2A] dark:bg-[#121614]"
    >
      <div
        ref={ref}
        className={`mx-auto max-w-6xl px-5 sm:px-8 reveal-item ${
          isVisible ? 'is-visible' : ''
        }`}
      >
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-mono text-xs tracking-wider text-[#2A5238] dark:text-[#6B9E7A]">
              02. Skills
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-medium tracking-tight text-[#161B18] dark:text-[#F1F4F2]">
              Tools &amp; Technical Foundations
            </h2>
          </div>

          {/* Functional interactive filter control */}
          <div
            role="tablist"
            aria-label="Filter skills by category"
            className="flex flex-wrap items-center gap-1.5 rounded-lg bg-[#E2E7E3] p-1 dark:bg-[#1B221F]"
          >
            {SKILL_CATEGORIES.map((category) => {
              const isSelected = selectedCategory === category.key;
              return (
                <button
                  key={category.key}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => {
                    setSelectedCategory(category.key);
                    setActiveSkillName(null);
                  }}
                  className={`min-h-[36px] rounded-md px-3.5 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4A7C59] ${
                    isSelected
                      ? 'bg-[#FFFFFF] text-[#161B18] shadow-xs dark:bg-[#2A5238] dark:text-[#F1F4F2]'
                      : 'text-[#4E5A53] hover:text-[#161B18] dark:text-[#A1ABA5] dark:hover:text-[#F1F4F2]'
                  }`}
                >
                  {category.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filteredSkills.map((skill) => {
            const isExpanded = activeSkillName === skill.name;
            return (
              <button
                key={skill.name}
                type="button"
                onClick={() =>
                  setActiveSkillName((prev) =>
                    prev === skill.name ? null : skill.name
                  )
                }
                aria-expanded={isExpanded}
                className={`group flex flex-col items-start rounded-lg border p-6 text-left transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4A7C59] ${
                  isExpanded
                    ? 'border-[#2A5238] bg-[#FFFFFF] dark:border-[#6B9E7A] dark:bg-[#19201D]'
                    : 'border-[#D8DED9] bg-[#F7F8F6] hover:-translate-y-0.5 hover:border-[#2A5238]/60 hover:bg-[#FFFFFF] dark:border-[#262E2A] dark:bg-[#161B19] dark:hover:border-[#6B9E7A]/60 dark:hover:bg-[#19201D]'
                }`}
              >
                <div className="flex w-full items-center justify-between gap-3 text-xs text-[#4E5A53] dark:text-[#A1ABA5]">
                  <span>{skill.categoryLabel}</span>
                  <span className="text-[#2A5238] dark:text-[#6B9E7A]">
                    {skill.focus}
                  </span>
                </div>

                <h3 className="mt-3 font-display text-xl font-medium text-[#161B18] dark:text-[#F1F4F2]">
                  {skill.name}
                </h3>

                <p className="mt-2.5 text-sm leading-relaxed text-[#4E5A53] dark:text-[#A1ABA5]">
                  {skill.description}
                </p>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}

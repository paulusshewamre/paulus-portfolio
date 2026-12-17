import { skillCategories } from '../data/skills';
import { Reveal } from '../components/motion/Reveal';
import { SectionHeading } from '../components/ui/SectionHeading';
import { SkillBadge, SkillIcon } from '../components/ui/SkillBadge';

export function Skills() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="py-14 md:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 min-[375px]:px-5 md:px-8 lg:px-10">
        <Reveal>
          <SectionHeading
            index="03 / CAPABILITIES"
            title="Technical Skills"
            id="skills-heading"
          />

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-6 lg:gap-6">
            {skillCategories.map((category, index) => {
              const spanClass =
                index < 3
                  ? 'lg:col-span-2'
                  : index === 4
                    ? 'md:col-span-2 lg:col-span-3'
                    : 'lg:col-span-3';

              return (
                <article
                  key={category.id}
                  className={`studio-surface min-w-0 rounded-2xl p-5 sm:p-6 ${spanClass}`}
                >
                  <div className="mb-4 flex items-center gap-3">
                    <span className="studio-subtle flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-[var(--accent-primary)]">
                      <SkillIcon iconKey={category.icon} className="h-4 w-4 shrink-0" />
                    </span>
                    <h3 className="font-display text-base font-bold text-[var(--text-primary)] sm:text-lg">
                      {category.title}
                    </h3>
                  </div>

                  <ul className="flex flex-wrap gap-2.5">
                    {category.items.map((item) => (
                      <SkillBadge
                        key={`${category.id}-${item.name}`}
                        name={item.name}
                        iconKey={item.iconKey}
                      />
                    ))}
                  </ul>
                </article>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

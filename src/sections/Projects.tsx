import { projects } from '../data/projects';
import { Reveal } from '../components/motion/Reveal';
import { StaggerItem } from '../components/motion/StaggerGroup';
import { ProjectCard } from '../components/ui/ProjectCard';
import { SectionHeading } from '../components/ui/SectionHeading';

export function Projects() {
  const hasFeatured = projects.some((project) => project.featured);

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="py-14 md:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 min-[375px]:px-5 md:px-8 lg:px-10">
        <Reveal>
          <SectionHeading
            index="02 / SELECTED WORK"
            title="Selected Projects"
            id="projects-heading"
          />
        </Reveal>

        <div
          className={
            hasFeatured
              ? 'grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-7'
              : 'grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-6 lg:gap-7'
          }
        >
          {projects.map((project, index) => {
            let itemClass = 'h-full';

            if (hasFeatured) {
              itemClass = project.featured ? 'col-span-full' : 'h-full';
            } else if (index < 3) {
              itemClass = 'h-full lg:col-span-2';
            } else if (index === 4) {
              itemClass =
                'h-full md:col-span-2 md:mx-auto md:w-[calc(50%-0.75rem)] lg:col-span-3 lg:mx-0 lg:w-auto';
            } else {
              itemClass = 'h-full lg:col-span-3';
            }

            return (
              <StaggerItem key={project.id} index={index} className={itemClass}>
                <ProjectCard project={project} />
              </StaggerItem>
            );
          })}
        </div>
      </div>
    </section>
  );
}

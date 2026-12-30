import type { Project } from "@/types/project";
import { Container } from "../layout/Container";
import { SectionHeading } from "../shared/SectionHeading";
import { ProjectCard } from "../work/ProjectCard";

export function FeaturedWork({ projects }: { projects: Project[] }) {
  const [lead, ...others] = projects;
  if (!lead) return null;

  return (
    <section className="on-dark patasi-edge bg-haku py-20 text-ink-invert sm:py-28">
      <Container>
        <SectionHeading
          title="Featured work"
          description="Films, photographic essays, and heritage documentation across the Kathmandu Valley."
          actionLabel="All work"
          actionHref="/work"
          invert
        />
        <div className="mt-10 grid gap-x-8 gap-y-12 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <ProjectCard project={lead} size="lead" headingLevel="h3" invert />
          </div>
          {others.length > 0 && (
            <div className="grid content-start gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-1">
              {others.slice(0, 2).map((project) => (
                <ProjectCard
                  key={project._id}
                  project={project}
                  headingLevel="h3"
                  invert
                />
              ))}
            </div>
          )}
        </div>
      </Container>
    </section>
  );
}

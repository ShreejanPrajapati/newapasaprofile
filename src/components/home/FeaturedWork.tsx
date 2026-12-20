import type { Project } from "@/types/project";
import { Container } from "../layout/Container";
import { SectionHeading } from "../shared/SectionHeading";
import { ProjectCard } from "../work/ProjectCard";

interface FeaturedWorkProps {
  projects: Project[];
}

export function FeaturedWork({ projects }: FeaturedWorkProps) {
  if (projects.length === 0) {
    return null;
  }

  return (
    <section className="py-16 sm:py-20">
      <Container>
        <SectionHeading
          eyebrow="Documentaries & Visual Stories"
          title="Featured Work"
          description="Films, photographic essays, and heritage documentation across the Kathmandu Valley."
          actionLabel="View All Work"
          actionHref="/work"
        />

        <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {projects.slice(0, 3).map((project) => (
            <ProjectCard key={project._id} project={project} />
          ))}
        </div>
      </Container>
    </section>
  );
}

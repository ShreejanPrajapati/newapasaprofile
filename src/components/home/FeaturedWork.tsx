import type { Project } from "@/types/project";
import { Container } from "../layout/Container";
import { SectionHeading } from "../shared/SectionHeading";
import { ProjectCard } from "../work/ProjectCard";

export function FeaturedWork({ projects }: { projects: Project[] }) {
  if (projects.length === 0) return null;

  return (
    <section className="py-section">
      <Container>
        <SectionHeading
          title="Featured work"
          description="Films, photographic essays, and heritage documentation across the Kathmandu Valley."
          actionLabel="All work"
          actionHref="/work"
        />
        <div className="stagger mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <ProjectCard key={project._id} project={project} headingLevel="h3" />
          ))}
        </div>
      </Container>
    </section>
  );
}

import type { Collaboration, HomepageData } from "@/types/global";
import { CollaborationCard } from "../collaborations/CollaborationCard";
import { Container } from "../layout/Container";
import { CallToAction } from "../shared/CallToAction";
import { SectionHeading } from "../shared/SectionHeading";

interface CollaborationSectionProps {
  homepage?: HomepageData | null;
  collaborations: Collaboration[];
}

export function CollaborationSection({
  homepage,
  collaborations,
}: CollaborationSectionProps) {
  return (
    <section className="bg-parchment py-section">
      <Container>
        <SectionHeading
          title={homepage?.collaborationHeading || "Selected collaborations"}
          description={
            homepage?.collaborationDescription ||
            "Working alongside cultural institutions, local communities, researchers, and aligned partners to document and sustain Newa heritage."
          }
          actionLabel="All collaborations"
          actionHref="/collaborations"
        />
        {collaborations.length > 0 && (
          <div className="mt-12 grid gap-x-10 gap-y-14 md:grid-cols-2">
            {collaborations.slice(0, 2).map((collab) => (
              <CollaborationCard
                key={collab._id}
                collab={collab}
                headingLevel="h3"
              />
            ))}
          </div>
        )}
        <CallToAction
          title={homepage?.ctaHeading || "Collaborate with Newa Pasa"}
          description={
            homepage?.ctaDescription ||
            "Interested in co-producing a cultural documentary, heritage walk, or research project?"
          }
          buttonLabel={homepage?.ctaButtonText || "Start a conversation"}
          buttonHref={homepage?.ctaButtonHref || "/contact?type=collaboration"}
        />
      </Container>
    </section>
  );
}

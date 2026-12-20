import { Container } from "@/components/layout/Container";
import { LoadingState } from "@/components/shared/LoadingState";

export default function CollaborationDetailLoading() {
  return (
    <Container size="narrow" className="py-12 sm:py-16">
      <LoadingState label="Loading collaboration details..." />
    </Container>
  );
}

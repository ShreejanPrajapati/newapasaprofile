import { Container } from "@/components/layout/Container";
import { ButtonLink } from "@/components/shared/ButtonLink";

export default function NotFound() {
  return (
    <Container className="py-24 sm:py-32">
      <h1 className="type-display text-title">Page not found</h1>
      <p className="mt-4 max-w-[52ch] text-lede text-ink-soft">
        The address may be mistyped, or the page may have moved. Our films and
        articles are a good place to pick up from.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <ButtonLink href="/work">See our work</ButtonLink>
        <ButtonLink href="/articles" variant="outline">
          Read articles
        </ButtonLink>
      </div>
    </Container>
  );
}

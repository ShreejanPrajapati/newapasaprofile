import { STILLS } from "@/data/stills";
import { ButtonLink } from "./ButtonLink";
import { StillImage } from "./StillImage";

interface CallToActionProps {
  title: string;
  description: string;
  buttonLabel: string;
  buttonHref: string;
}

export function CallToAction({
  title,
  description,
  buttonLabel,
  buttonHref,
}: CallToActionProps) {
  return (
    <section className="on-dark reveal relative isolate mt-section overflow-hidden rounded-card bg-timber px-6 py-16 text-center text-ink-invert sm:py-20">
      <StillImage
        still={STILLS.candle}
        sizes="(min-width: 82rem) 1216px, 100vw"
        decorative
        className="-z-20"
      />
      <div className="absolute inset-0 -z-10 bg-timber/75" />
      <h2 className="mx-auto max-w-[24ch] text-title">{title}</h2>
      <p className="mx-auto mt-4 max-w-[52ch] text-balance text-lede">
        {description}
      </p>
      <ButtonLink href={buttonHref} className="mt-8">
        {buttonLabel}
      </ButtonLink>
    </section>
  );
}

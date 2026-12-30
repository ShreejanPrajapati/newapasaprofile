import { ButtonLink } from "./ButtonLink";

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
    <div className="reveal mt-section border-t border-line pt-16 text-center">
      <h2 className="mx-auto max-w-[24ch] text-title">{title}</h2>
      <p className="mx-auto mt-4 max-w-[52ch] text-balance text-lede text-ink-soft">
        {description}
      </p>
      <ButtonLink href={buttonHref} className="mt-8">
        {buttonLabel}
      </ButtonLink>
    </div>
  );
}

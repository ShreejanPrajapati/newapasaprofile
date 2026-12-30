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
    <div className="mt-20 flex flex-col gap-x-12 gap-y-6 border-t border-ink pt-8 lg:flex-row lg:items-center lg:justify-between">
      <div>
        <h2 className="text-heading">{title}</h2>
        <p className="mt-2 max-w-[60ch] text-ink-soft">{description}</p>
      </div>
      <ButtonLink href={buttonHref} className="shrink-0 self-start lg:self-auto">
        {buttonLabel}
      </ButtonLink>
    </div>
  );
}

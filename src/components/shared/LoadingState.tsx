export function LoadingState({ label = "Loading archive..." }: { label?: string }) {
  return (
    <div
      className="flex flex-col items-center justify-center border border-[var(--color-border)] bg-[var(--color-surface)] px-6 py-16 text-center"
      role="status"
      aria-live="polite"
    >
      <div className="h-6 w-6 animate-spin rounded-full border-2 border-[var(--color-border-strong)] border-t-[var(--color-heritage-red)]" />
      <p className="mt-3 text-sm text-[var(--color-charcoal-muted)]">{label}</p>
    </div>
  );
}

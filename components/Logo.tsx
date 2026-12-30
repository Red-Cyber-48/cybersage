/** A small signpost. The same drawing is used in app/icon.svg. */
export function Logo({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true" focusable="false">
      <path d="M14 2h4v29h-4z" fill="var(--pole)" />
      <path d="M4 5h19l6 5-6 5H4z" fill="var(--blue)" />
      <path d="M28 17H9l-6 5 6 5h19z" fill="var(--yellow)" />
    </svg>
  );
}

/** A message with one highlighted line. The same drawing is used in app/icon.svg. */
export function Logo({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true" focusable="false">
      <path d="M11 1h10a10 10 0 0 1 10 10v10a10 10 0 0 1-10 10H4a3 3 0 0 1-3-3V11A10 10 0 0 1 11 1z" fill="var(--blue)" />
      <path d="M8 11.5h12" stroke="#fff" strokeWidth="3" strokeLinecap="round" />
      <path d="M8 19.5h16" stroke="var(--yellow)" strokeWidth="5.5" />
    </svg>
  );
}

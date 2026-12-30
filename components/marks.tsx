import { IconShapes, type IconName } from "./icons";

/*
 * Round-cornered marks with one square corner, like a chat bubble.
 * - yellow "!": something suspicious
 * - red cross: something to never do
 * - green tick: something to do
 * They are decorative: the text next to them always says the same thing.
 */

type MarkProps = { className?: string };

function Mark({ className, color, ink, icon }: MarkProps & { color: string; ink: string; icon: IconName }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true" focusable="false">
      <path d="M16 0h16a16 16 0 0 1 16 16v16a16 16 0 0 1-16 16H4a4 4 0 0 1-4-4V16A16 16 0 0 1 16 0z" fill={color} />
      <g transform="translate(9 9) scale(1.25)" color={ink}>
        <IconShapes name={icon} />
      </g>
    </svg>
  );
}

export function AlertMark({ className }: MarkProps) {
  return <Mark className={className} color="var(--yellow)" ink="var(--ink)" icon="exclamation" />;
}

export function NeverMark({ className }: MarkProps) {
  return <Mark className={className} color="var(--red)" ink="#fff" icon="close" />;
}

export function DoMark({ className }: MarkProps) {
  return <Mark className={className} color="var(--green)" ink="#fff" icon="check" />;
}

/** A blue mark with any pictogram, for subjects and steps. */
export function IconMark({ className, icon }: MarkProps & { icon: IconName }) {
  return <Mark className={className} color="var(--blue)" ink="#fff" icon={icon} />;
}

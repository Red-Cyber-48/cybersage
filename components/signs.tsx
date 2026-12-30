import { IconShapes, type IconName } from "./icons";

/*
 * The road sign code used on the whole site:
 * - red triangle: a sign of a scam
 * - red octagon: something to never do
 * - blue circle: something to do
 */

type SignProps = { className?: string };

export function WarningSign({ className }: SignProps) {
  return (
    <svg viewBox="0 0 100 90" className={className} aria-hidden="true" focusable="false">
      <path
        d="M50 9 91 81H9z"
        fill="#fff"
        stroke="var(--red)"
        strokeWidth="12"
        strokeLinejoin="round"
      />
      <path d="M50 34v22" stroke="var(--text)" strokeWidth="9" strokeLinecap="round" />
      <circle cx="50" cy="69" r="5.4" fill="var(--text)" />
    </svg>
  );
}

const OCTAGON = "M30 3h40l27 27v40L70 97H30L3 70V30z";

export function StopSign({ className }: SignProps) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true" focusable="false">
      <path d={OCTAGON} fill="var(--red)" />
      <path
        d={OCTAGON}
        transform="translate(6 6) scale(.88)"
        fill="none"
        stroke="#fff"
        strokeWidth="4"
      />
      <text
        x="50"
        y="60"
        textAnchor="middle"
        fontSize="29"
        fontWeight="800"
        textLength="70"
        lengthAdjust="spacingAndGlyphs"
        fill="#fff"
      >
        STOP
      </text>
    </svg>
  );
}

export function DutySign({ className, icon = "check" }: SignProps & { icon?: IconName }) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true" focusable="false">
      <circle cx="50" cy="50" r="48" fill="var(--blue)" />
      <circle cx="50" cy="50" r="42.5" fill="none" stroke="#fff" strokeWidth="3" />
      <g transform="translate(21 21) scale(2.42)" color="#fff">
        <IconShapes name={icon} />
      </g>
    </svg>
  );
}

/** Used on the "page not found" page. */
export function DeadEndSign({ className }: SignProps) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true" focusable="false">
      <rect x="2" y="2" width="96" height="96" rx="8" fill="var(--blue)" />
      <rect x="7" y="7" width="86" height="86" rx="4" fill="none" stroke="#fff" strokeWidth="3" />
      <path d="M50 86V42" stroke="#fff" strokeWidth="15" />
      <path d="M22 32h56" stroke="#fff" strokeWidth="21" />
      <path d="M25 32h50" stroke="var(--red)" strokeWidth="15" />
    </svg>
  );
}

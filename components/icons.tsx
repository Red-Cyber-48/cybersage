import type { ReactNode } from "react";

/*
 * Pictograms, all drawn on a 24 x 24 grid.
 * They are decorative: the text next to them always says the same thing.
 */

export type IconName =
  | "phone"
  | "sms"
  | "email"
  | "internet"
  | "speaker"
  | "stop"
  | "menu"
  | "close"
  | "print"
  | "check"
  | "hand"
  | "search"
  | "people"
  | "question"
  | "exclamation"
  | "checklist"
  | "arrow";

const drawings: Record<IconName, ReactNode> = {
  phone: (
    <path
      fill="currentColor"
      d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.6 21 3 13.4 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1z"
    />
  ),
  sms: (
    <>
      <path d="M4 4h16a1.5 1.5 0 0 1 1.5 1.5v9A1.5 1.5 0 0 1 20 16h-8l-5 4.5V16H4a1.5 1.5 0 0 1-1.5-1.5v-9A1.5 1.5 0 0 1 4 4z" />
      <path d="M7 10h.01M12 10h.01M17 10h.01" strokeWidth="2.6" />
    </>
  ),
  email: (
    <>
      <rect x="2.5" y="5" width="19" height="14" rx="1.5" />
      <path d="m3.5 6.5 8.5 7 8.5-7" />
    </>
  ),
  internet: (
    <>
      <rect x="2.5" y="4" width="19" height="12.5" rx="1.5" />
      <path d="M12 16.5V20M7.5 20.5h9" />
    </>
  ),
  speaker: (
    <>
      <path fill="currentColor" d="M3.5 9.5h3.7L12 5.5v13l-4.8-4H3.5z" />
      <path d="M15.5 9a4.2 4.2 0 0 1 0 6M18.3 6.3a8 8 0 0 1 0 11.4" />
    </>
  ),
  stop: <rect fill="currentColor" x="6" y="6" width="12" height="12" rx="1" />,
  menu: <path d="M4 6.5h16M4 12h16M4 17.5h16" strokeWidth="2.4" />,
  close: <path d="m6 6 12 12M18 6 6 18" strokeWidth="2.4" />,
  print: (
    <>
      <path d="M7 8V3.5h10V8M7 17H4.5A1.5 1.5 0 0 1 3 15.5V9.5A1.5 1.5 0 0 1 4.5 8h15A1.5 1.5 0 0 1 21 9.5v6a1.5 1.5 0 0 1-1.5 1.5H17" />
      <path d="M7 13.5h10v7H7z" />
    </>
  ),
  check: <path d="m5 12.5 4.8 4.8L19.5 7" strokeWidth="3" />,
  hand: (
    <>
      <path d="M8.2 12V6M11.2 11V3.8M14.2 11V4.6M17.2 12V7.2" strokeWidth="2.5" />
      <path
        fill="currentColor"
        strokeWidth="1"
        d="M7.2 11h11.1v4.5c0 3.2-2 5.5-5.3 5.5-2.7 0-4-1-5.3-3L4 13.2c-.5-.8-.2-1.7.5-2 .7-.4 1.5-.1 2 .5l.7.9z"
      />
    </>
  ),
  search: (
    <>
      <circle cx="10.5" cy="10.5" r="6.5" strokeWidth="2.4" />
      <path d="m15.5 15.5 5 5" strokeWidth="3" />
    </>
  ),
  people: (
    <>
      <circle fill="currentColor" cx="7.5" cy="8.5" r="2.7" />
      <circle fill="currentColor" cx="16.5" cy="8.5" r="2.7" />
      <path
        fill="currentColor"
        d="M2.8 19v-1.5a4.3 4.3 0 0 1 8.6 0V19zM12.6 19v-1.5a4.3 4.3 0 0 1 8.6 0V19z"
      />
    </>
  ),
  question: (
    <>
      <path d="M8 8.3a4 4 0 1 1 6 3.5c-1.4.8-2 1.5-2 3" strokeWidth="2.8" />
      <path d="M12 19.3h.01" strokeWidth="3.6" />
    </>
  ),
  exclamation: (
    <>
      <path d="M12 4.5v9.5" strokeWidth="3.2" />
      <path d="M12 19h.01" strokeWidth="3.8" />
    </>
  ),
  checklist: (
    <>
      <path d="m3 6.5 1.8 1.8L8 4.8M3 16.5l1.8 1.8L8 14.8" strokeWidth="2.2" />
      <path d="M11.5 7H21M11.5 17H21" strokeWidth="2.4" />
    </>
  ),
  arrow: <path d="M4 12h15M13 5.5l6.5 6.5-6.5 6.5" strokeWidth="2.6" />,
};

export function IconShapes({ name }: { name: IconName }) {
  return (
    <g fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      {drawings[name]}
    </g>
  );
}

export function Icon({ name, className }: { name: IconName; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className ?? "icon"} aria-hidden="true" focusable="false">
      <IconShapes name={name} />
    </svg>
  );
}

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
  | "path"
  | "globe"
  | "question"
  | "exclamation"
  | "checklist"
  | "arrow"
  | "lock"
  | "clock"
  | "card"
  | "power"
  | "share"
  | "book"
  | "heart"
  | "camera"
  | "home"
  | "bell"
  | "settings"
  | "cart"
  | "chart"
  | "gift"
  | "car";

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
  globe: (
    <>
      <circle cx="12" cy="12" r="8.7" />
      <path d="M3.3 12h17.4M12 3.3c5 5.2 5 12.2 0 17.4-5-5.2-5-12.2 0-17.4z" />
    </>
  ),
  path: (
    <>
      <path d="M6.2 19.5C6.2 13.5 17.5 15.5 17.5 10S8 9.5 8 4.5" />
      <circle fill="currentColor" cx="6.2" cy="19.5" r="1.5" />
      <circle fill="currentColor" cx="8" cy="4.5" r="1.5" />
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
  lock: (
    <>
      <rect fill="currentColor" x="4.5" y="10.5" width="15" height="10" rx="1.5" />
      <path d="M8 10.5V7.5a4 4 0 0 1 8 0v3" strokeWidth="2.4" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 6.5V12l3.8 2.4" strokeWidth="2.4" />
    </>
  ),
  card: (
    <>
      <rect x="2.5" y="5" width="19" height="14" rx="2" />
      <path d="M2.5 9.8h19" strokeWidth="3.4" />
      <path d="M6 15h4" />
    </>
  ),
  power: (
    <>
      <path d="M12 3v8.5" strokeWidth="2.8" />
      <path d="M7 6.2a7.8 7.8 0 1 0 10 0" strokeWidth="2.6" />
    </>
  ),
  share: (
    <>
      <path d="M12 15V3.5M7.5 7.5 12 3l4.5 4.5" strokeWidth="2.4" />
      <path d="M7 11.5H4.5v9h15v-9H17" />
    </>
  ),
  book: (
    <>
      <path d="M12 6.5C10 5 7 4.5 3 4.5v14c4 0 7 .5 9 2 2-1.5 5-2 9-2v-14c-4 0-7 .5-9 2z" />
      <path d="M12 6.5v14" />
    </>
  ),
  heart: (
    <path
      fill="currentColor"
      d="M12 20C5.5 15.5 3 12.3 3 8.8A4.7 4.7 0 0 1 12 6.7a4.7 4.7 0 0 1 9 2.1c0 3.5-2.5 6.7-9 11.2z"
    />
  ),
  camera: (
    <>
      <path d="M3 7.5h4L8.5 5h7L17 7.5h4v12H3z" />
      <circle cx="12" cy="13" r="3.6" />
    </>
  ),
  home: <path d="M3.5 11.5 12 4l8.5 7.5M6 10v10h12V10M10.5 20v-5.5h3V20" />,
  cart: (
    <>
      <path d="M2.5 4h3l2.6 11h10l2.4-8H6.3" />
      <path d="M9.5 19.5h.01M17 19.5h.01" strokeWidth="3.4" />
    </>
  ),
  chart: (
    <>
      <path d="M3.5 3.5v17h17" />
      <path d="m7 15 4-4.5 3 2.5 5.5-7" />
    </>
  ),
  gift: (
    <>
      <path d="M4.5 12v8.5h15V12M3 7.5h18V12H3zM12 7.5v13" />
      <path d="M12 7.5C8 7.5 7 6.2 7 5s1-1.8 2-1.8c1.7 0 3 2 3 4.3 0-2.3 1.3-4.3 3-4.3 1 0 2 .6 2 1.8s-1 2.5-5 2.5z" />
    </>
  ),
  car: (
    <>
      <path d="M3 16.5v-4l2-6h14l2 6v4zM3.5 12h17" />
      <path d="M6.5 17v2.5M17.5 17v2.5" strokeWidth="2.6" />
    </>
  ),
  settings: (
    <>
      <path d="M3 7h8M17 7h4M3 17h4M13 17h8" />
      <circle cx="14" cy="7" r="3" />
      <circle cx="10" cy="17" r="3" />
    </>
  ),
  bell: (
    <>
      <path d="M5 17.5c1.5-1.8 2-3.5 2-7a5 5 0 0 1 10 0c0 3.5.5 5.2 2 7z" />
      <path d="M10 20.5h4" strokeWidth="2.6" />
    </>
  ),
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
    <svg viewBox="0 0 24 24" className={className ? `icon ${className}` : "icon"} aria-hidden="true" focusable="false">
      <IconShapes name={name} />
    </svg>
  );
}

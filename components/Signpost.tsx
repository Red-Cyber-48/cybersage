import Link from "next/link";
import { Icon, type IconName } from "./icons";
import { WarningSign } from "./signs";
import styles from "./Signpost.module.css";

type Panel = {
  href: string;
  title: string;
  detail: string;
  color: "blue" | "green" | "yellow" | "red";
  direction: "left" | "right";
  icon: IconName | "warning";
};

const panels: Panel[] = [
  {
    href: "/arnaques",
    title: "Reconnaître les arnaques",
    detail: "Sept pièges expliqués pas à pas",
    color: "blue",
    direction: "right",
    icon: "warning",
  },
  {
    href: "/entrainement",
    title: "M’entraîner",
    detail: "Dix situations, sans limite de temps",
    color: "green",
    direction: "left",
    icon: "checklist",
  },
  {
    href: "/doute",
    title: "J’ai un doute, là, maintenant",
    detail: "Une seule question pour y voir clair",
    color: "yellow",
    direction: "right",
    icon: "question",
  },
  {
    href: "/urgence",
    title: "Je me suis fait avoir",
    detail: "Les gestes à faire, dans l’ordre",
    color: "red",
    direction: "left",
    icon: "phone",
  },
];

/*
 * The shape is stretched to the size of the text. Borders keep the same
 * thickness because their strokes do not scale.
 */
function PanelShape({ direction }: { direction: Panel["direction"] }) {
  const path = direction === "right" ? "M0 0H90L100 50 90 100H0z" : "M100 0H10L0 50 10 100H100z";
  return (
    <svg
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
      className={styles.shape}
      aria-hidden="true"
      focusable="false"
    >
      <path d={path} className={styles.edge} />
      <path d={path} className={styles.border} />
      <path d={path} className={styles.face} />
    </svg>
  );
}

/** The main navigation of the home page: a post with four direction signs. */
export function Signpost() {
  return (
    <nav className={styles.signpost} aria-label="Que voulez-vous faire ?">
      <span className={styles.pole} aria-hidden="true" />
      <ul className={styles.panels}>
        {panels.map((panel) => (
          <li key={panel.href}>
            <Link
              href={panel.href}
              className={`${styles.panel} ${styles[panel.color]} ${styles[panel.direction]}`}
            >
              <PanelShape direction={panel.direction} />
              {panel.icon === "warning" ? (
                <WarningSign className={styles.icon} />
              ) : (
                <Icon name={panel.icon} className={styles.icon} />
              )}
              <span className={styles.label}>
                <span className={styles.title}>{panel.title}</span>
                <span className={styles.detail}>{panel.detail}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

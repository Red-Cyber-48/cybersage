import type { ReactNode, RefObject } from "react";
import type { LessonScreen } from "@/content/types";
import type { Lang } from "@/lib/i18n";
import { AddressExamples } from "../AddressLesson";
import { IconMark } from "../marks";
import { ChoiceScreen } from "./ChoiceScreen";
import { OpenCards } from "./OpenCards";
import { SeriesScreen } from "./SeriesScreen";
import { StoryScreen } from "./StoryScreen";
import { TrapsScreen } from "./TrapsScreen";
import styles from "./Screens.module.css";

type FullScreenProps = {
  lang: Lang;
  screen: LessonScreen;
  headingRef: RefObject<HTMLHeadingElement | null>;
  /** The button to go on. An exercise only shows it once it is done. */
  next: ReactNode;
};

/** One screen of a full lesson: a title, one line to say what to do, then the activity. */
export function FullScreen({ lang, screen, headingRef, next }: FullScreenProps) {
  return (
    <div className={styles.screen}>
      <h2 ref={headingRef} tabIndex={-1}>
        {screen.title}
      </h2>
      {screen.intro && <p className={styles.intro}>{screen.intro}</p>}

      {screen.kind === "story" && <StoryScreen lang={lang} screen={screen} next={next} />}
      {screen.kind === "traps" && <TrapsScreen lang={lang} screen={screen} next={next} />}
      {screen.kind === "series" && <SeriesScreen lang={lang} screen={screen} next={next} />}
      {screen.kind === "choice" && <ChoiceScreen lang={lang} screen={screen} next={next} />}

      {screen.kind === "address" && (
        <>
          <AddressExamples lang={lang} examples={screen.examples} isAccount={screen.about === "account"} />
          <p>{screen.outro}</p>
          {next}
        </>
      )}

      {screen.kind === "cards" && (
        <>
          <OpenCards lang={lang} cards={screen.cards} />
          {next}
        </>
      )}

      {screen.kind === "gestures" && (
        <>
          <ol className={styles.gestures}>
            {screen.gestures.map((gesture) => (
              <li key={gesture.title}>
                <IconMark icon={gesture.icon} className={styles.gestureMark} />
                <h3>{gesture.title}</h3>
                <p>{gesture.text}</p>
                {gesture.help && <OpenCards lang={lang} cards={gesture.help} />}
              </li>
            ))}
          </ol>
          {next}
        </>
      )}

      {screen.kind === "phrases" && (
        <>
          <dl className={styles.phrases}>
            {screen.phrases.map((phrase) => (
              <div key={phrase.to}>
                <dt>{phrase.to}</dt>
                <dd>{lang === "fr" ? `« ${phrase.text} »` : `“${phrase.text}”`}</dd>
              </div>
            ))}
          </dl>
          {next}
        </>
      )}
    </div>
  );
}

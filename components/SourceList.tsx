import { sources, type SourceId } from "@/content/sources";

/** Official pages. They are in French, so their titles are too, in both versions of the site. */

export function SourceList({ ids }: { ids: SourceId[] }) {
  return (
    <ul className="source-list" lang="fr">
      {ids.map((id) => (
        <li key={id}>
          <a href={sources[id].url}>{sources[id].label}</a> ({sources[id].publisher})
        </li>
      ))}
    </ul>
  );
}

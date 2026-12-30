import { sources, type SourceId } from "@/content/sources";

export function SourceList({ ids }: { ids: SourceId[] }) {
  return (
    <ul className="source-list">
      {ids.map((id) => (
        <li key={id}>
          <a href={sources[id].url}>{sources[id].label}</a> ({sources[id].publisher})
        </li>
      ))}
    </ul>
  );
}

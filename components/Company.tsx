import { LEAD, TROUPES } from "@/lib/artists";
import Pic from "./Pic";

/** Everyone together, layered in depth as on the event poster. */
export default function Company({ lazy = false }: { lazy?: boolean }) {
  const load = lazy ? "lazy" : "eager";
  return (
    <div className="company" role="img" aria-label="The artists of the evening">
      <div className="co co-lead">
        <Pic src={LEAD.src} loading={load} fetchPriority="low" />
      </div>
      {TROUPES.map((t) => (
        <div key={t.id} className={`co co-${t.id}`}>
          <Pic src={t.src} loading={load} fetchPriority="low" />
        </div>
      ))}
    </div>
  );
}

import Pic from "./Pic";

export const LIGHTS = ["amb", "l0", "l1", "l2", "l3", "mic", "inst"] as const;

/**
 * The concert stage. Each image is the same camera lit by a single source, so stacking them
 * with a screen blend and fading them in relights the scene the way real lamps would.
 */
export default function Stage({ lit = false, lazy = false }: { lit?: boolean; lazy?: boolean }) {
  return (
    <div className="stage" aria-hidden>
      {LIGHTS.map((l) => (
        <Pic
          key={l}
          src={`/stage/stage-p-${l}.webp`}
          wide={`/stage/stage-l-${l}.webp`}
          data-light={l}
          loading={lazy ? "lazy" : "eager"}
          fetchPriority={lazy ? "auto" : "high"}
          style={{ opacity: lit ? 1 : l === "amb" ? 0.8 : 0 }}
        />
      ))}
    </div>
  );
}

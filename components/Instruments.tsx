import Pic from "./Pic";

export const INSTRUMENTS = ["mic", "guitar", "violin", "tabla", "congas"] as const;

/** The instruments, each alone in the light and then gathered, before the artists step in. */
export default function Instruments() {
  return (
    <>
      {INSTRUMENTS.map((p) => (
        <div key={p} className={`act act-piece act-${p}`} aria-hidden>
          <div className="piece-move layer">
            <Pic className="piece" src={`/stage/${p}.webp`} loading="lazy" />
          </div>
        </div>
      ))}
      <div className="act act-ensemble" aria-hidden>
        <div className="ensemble">
          {["congas", "guitar", "violin", "mic", "tabla"].map((p) => (
            <Pic key={p} className={`en-${p}`} src={`/stage/${p}.webp`} loading="lazy" />
          ))}
        </div>
      </div>
    </>
  );
}

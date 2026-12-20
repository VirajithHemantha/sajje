export type SoundState = "idle" | "on" | "off";

/** Length of the song loop (19 bars) in seconds. The file carries a little extra so the seam is inaudible. */
const LOOP = 41.457;
const LEAD = 0.08;

/** Background score on Web Audio: sample-accurate looping and smooth fades. */
export class Score {
  private ctx: AudioContext | null = null;
  private gain: GainNode | null = null;
  private data: Promise<ArrayBuffer | null>;
  private wanted = false;
  private dead = false;

  constructor(url: string, private notify: (s: SoundState) => void) {
    this.data = fetch(url).then((r) => (r.ok ? r.arrayBuffer() : null)).catch(() => null);
  }

  /** Must be called from the guest's tap so browsers allow playback. */
  async start() {
    if (this.ctx) return;
    const ctx = new AudioContext();
    this.ctx = ctx;
    void ctx.resume();
    const raw = await this.data;
    if (!raw || this.dead) return;
    const buffer = await ctx.decodeAudioData(raw).catch(() => null);
    if (!buffer || this.dead) return;
    const src = ctx.createBufferSource();
    src.buffer = buffer;
    src.loop = true;
    src.loopStart = LEAD;
    src.loopEnd = LEAD + LOOP;
    this.gain = ctx.createGain();
    this.gain.gain.value = 0;
    src.connect(this.gain).connect(ctx.destination);
    src.start();
    this.wanted = true;
    this.fade(0.55, 4);
    this.notify("on");
  }

  toggle() {
    this.wanted = !this.wanted;
    this.fade(this.wanted ? 0.55 : 0, 0.9);
    this.notify(this.wanted ? "on" : "off");
  }

  setHidden(hidden: boolean) {
    if (hidden) void this.ctx?.suspend();
    else void this.ctx?.resume();
  }

  dispose() {
    this.dead = true;
    void this.ctx?.close();
  }

  private fade(to: number, seconds: number) {
    if (!this.ctx || !this.gain) return;
    const g = this.gain.gain;
    const now = this.ctx.currentTime;
    g.cancelScheduledValues(now);
    g.setValueAtTime(g.value, now);
    g.linearRampToValueAtTime(to, now + seconds);
  }
}

import { useEffect, useRef, useState, type CSSProperties, type MouseEvent } from "react";
import { ArrowUpRight, X } from "lucide-react";
import { doors, type Door } from "@/lib/portfolio-data";

type Box = { top: number; left: number; width: number; height: number };
type Overlay = { door: Door; box: Box; expanded: boolean };

const MORPH_MS = 780;

const css = `
.stg { --ease: cubic-bezier(0.7, 0, 0.2, 1); --out: cubic-bezier(0.16, 1, 0.3, 1); }
.stg-grain::after {
  content: ""; position: absolute; inset: 0; pointer-events: none; opacity: 0.16; mix-blend-mode: overlay;
  background-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 0.9 0'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>");
}
.stg-list { display: flex; gap: 0.75rem; height: 36rem; }
.stg-item { position: relative; flex: 1 1 0; min-width: 0; transition: flex-grow 0.8s var(--ease); }
.stg-item.is-hot { flex-grow: 3.6; }
.stg-panel {
  position: absolute; inset: 0; width: 100%; overflow: hidden; border-radius: 1.5rem; text-align: left; color: var(--ink-foreground);
  background: var(--c); cursor: pointer; isolation: isolate;
  box-shadow: inset 0 0 0 1px oklch(1 0 0 / 10%);
  transition: transform 0.6s var(--out), box-shadow 0.6s var(--out);
}
.stg-panel:hover { transform: translateY(-6px); box-shadow: inset 0 0 0 1px oklch(1 0 0 / 22%), 0 40px 60px -30px color-mix(in oklch, var(--c) 80%, black); }
.stg-panel:focus-visible { outline: 3px solid var(--ink-foreground); outline-offset: 4px; }
.stg-mesh { position: absolute; inset: 0; z-index: -1; overflow: hidden; }
.stg-mesh i { position: absolute; border-radius: 999px; filter: blur(48px); opacity: 0.85; }
.stg-mesh i:nth-child(1) { width: 70%; aspect-ratio: 1; left: -15%; top: -20%; background: color-mix(in oklch, var(--c) 72%, white); animation: stg-drift-a 14s ease-in-out infinite alternate; }
.stg-mesh i:nth-child(2) { width: 80%; aspect-ratio: 1; right: -30%; bottom: -35%; background: color-mix(in oklch, var(--c) 55%, black); animation: stg-drift-b 17s ease-in-out infinite alternate; }
.stg-mesh i:nth-child(3) { width: 40%; aspect-ratio: 1; right: 5%; top: 8%; background: color-mix(in oklch, var(--c) 60%, oklch(0.85 0.12 80)); opacity: 0.45; animation: stg-drift-a 11s ease-in-out infinite alternate-reverse; }
@keyframes stg-drift-a { to { transform: translate(18%, 14%) scale(1.15); } }
@keyframes stg-drift-b { to { transform: translate(-16%, -12%) scale(0.9); } }
.stg-spot {
  position: absolute; inset: 0; z-index: 0; opacity: 0; transition: opacity 0.4s;
  background: radial-gradient(22rem circle at var(--mx, 50%) var(--my, 50%), oklch(1 0 0 / 22%), transparent 60%);
}
.stg-panel:hover .stg-spot { opacity: 1; }
.stg-num { position: absolute; left: 1.5rem; top: 1.4rem; z-index: 1; font-family: var(--font-mono); font-size: 0.75rem; letter-spacing: 0.18em; opacity: 0.75; }
.stg-arrow {
  position: absolute; right: 1.1rem; top: 1.1rem; z-index: 1; display: grid; place-items: center; width: 2.6rem; height: 2.6rem; border-radius: 999px;
  border: 1px solid oklch(1 0 0 / 35%); transition: transform 0.6s var(--out), background 0.3s, color 0.3s;
}
.stg-panel:hover .stg-arrow { transform: rotate(45deg); background: var(--ink-foreground); color: var(--ink); }
.stg-vert {
  position: absolute; left: 1.35rem; bottom: 1.5rem; z-index: 1; writing-mode: vertical-rl; transform: rotate(180deg);
  font-size: 1.6rem; font-weight: 600; letter-spacing: -0.01em; white-space: nowrap; transition: opacity 0.4s;
}
.stg-item.is-hot .stg-vert { opacity: 0; transition-duration: 0.15s; }
.stg-full { position: absolute; left: 1.75rem; right: 1.75rem; bottom: 1.75rem; z-index: 1; opacity: 0; transform: translateY(14px); transition: opacity 0.2s, transform 0.2s; pointer-events: none; }
.stg-item.is-hot .stg-full { opacity: 1; transform: none; transition: opacity 0.6s 0.25s var(--out), transform 0.7s 0.25s var(--out); }
.stg-kicker { font-family: var(--font-mono); font-size: 0.7rem; letter-spacing: 0.16em; text-transform: uppercase; opacity: 0.75; }
.stg-title { margin-top: 0.75rem; font-size: clamp(1.8rem, 3.4vw, 3.1rem); font-weight: 600; line-height: 0.98; letter-spacing: -0.03em; }
.stg-blurb { margin-top: 0.9rem; max-width: 26rem; font-size: 0.95rem; opacity: 0.8; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
.stg-open { margin-top: 1.2rem; display: inline-flex; align-items: center; gap: 0.5rem; font-size: 0.8rem; letter-spacing: 0.08em; text-transform: uppercase; }
.stg-open::before { content: ""; width: 2.2rem; height: 1px; background: currentColor; transition: width 0.5s var(--out); }
.stg-panel:hover .stg-open::before { width: 3.6rem; }

@media (max-width: 767px) {
  .stg-list { flex-direction: column; height: auto; }
  .stg-item, .stg-item.is-hot { flex: none; height: 15rem; }
  .stg-vert { display: none; }
  .stg-full { opacity: 1; transform: none; }
  .stg-kicker { display: none; }
  .stg-title { font-size: 1.9rem; }
}

/* ---- the morphing room ---- */
.stg-room { position: fixed; z-index: 60; overflow: hidden; color: var(--ink-foreground); background: var(--c); transition: top ${MORPH_MS}ms var(--ease), left ${MORPH_MS}ms var(--ease), width ${MORPH_MS}ms var(--ease), height ${MORPH_MS}ms var(--ease), border-radius ${MORPH_MS}ms var(--ease); border-radius: 1.5rem; }
.stg-room.is-full { overflow-y: auto; border-radius: 0; }
.stg-room .stg-mesh i { filter: blur(80px); }
.stg-bignum { position: absolute; right: -2vw; top: -6vw; z-index: 0; font-size: 38vw; line-height: 1; font-weight: 700; letter-spacing: -0.06em; color: oklch(1 0 0 / 7%); pointer-events: none; user-select: none; }
.stg-in { opacity: 0; transform: translateY(26px); transition: opacity 0.5s, transform 0.5s; }
.stg-room.is-in .stg-in { opacity: 1; transform: none; transition: opacity 0.9s var(--out), transform 0.9s var(--out); transition-delay: calc(var(--d, 0) * 90ms + 380ms); }
.stg-mask { display: block; overflow: hidden; padding-bottom: 0.08em; }
.stg-mask > span { display: block; transform: translateY(112%); transition: transform 0.4s; }
.stg-room.is-in .stg-mask > span { transform: none; transition: transform 1s var(--out); transition-delay: calc(var(--d, 0) * 110ms + 420ms); }
.stg-fact { background: color-mix(in oklch, var(--c) 82%, black); }
.stg-close { transition: background 0.3s, color 0.3s, transform 0.5s var(--out); }
.stg-close:hover { background: var(--ink-foreground); color: var(--ink); }
.stg-close:hover svg { transform: rotate(90deg); }
.stg-close svg { transition: transform 0.5s var(--out); }
.stg-cta { transition: transform 0.5s var(--out), gap 0.3s; }
.stg-cta:hover { transform: translateY(-3px); gap: 0.9rem; }

@media (prefers-reduced-motion: reduce) {
  .stg-item, .stg-panel, .stg-room, .stg-in, .stg-mask > span, .stg-full { transition: none !important; }
  .stg-mesh i { animation: none; }
}
`;

function reduced() {
  return typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function boxOf(id: string): Box {
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const el = document.querySelector<HTMLElement>(`[data-stg="${id}"]`);
  if (el) {
    const r = el.getBoundingClientRect();
    if (r.bottom > 0 && r.top < vh) return { top: r.top, left: r.left, width: r.width, height: r.height };
  }
  return { top: vh * 0.3, left: vw * 0.3, width: vw * 0.4, height: vh * 0.4 };
}

export function Showcase({ roomId, setRoomId }: { roomId: string | null; setRoomId: (id: string | null) => void }) {
  const [hot, setHot] = useState(0);
  const [overlay, setOverlay] = useState<Overlay | null>(null);
  const closing = useRef(false);

  useEffect(() => {
    if (!roomId || closing.current) return;
    if (overlay?.door.id === roomId) return;
    const door = doors.find((d) => d.id === roomId);
    if (!door) return;
    const box = boxOf(roomId);
    if (reduced()) {
      setOverlay({ door, box, expanded: true });
      return;
    }
    setOverlay({ door, box, expanded: false });
    requestAnimationFrame(() =>
      requestAnimationFrame(() => setOverlay((o) => (o ? { ...o, expanded: true } : o))),
    );
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [roomId]);

  function close() {
    if (!overlay || closing.current) return;
    const done = () => {
      closing.current = false;
      setOverlay(null);
      setRoomId(null);
    };
    if (reduced()) return done();
    closing.current = true;
    setOverlay({ ...overlay, box: boxOf(overlay.door.id), expanded: false });
    window.setTimeout(done, MORPH_MS + 40);
  }

  function track(e: MouseEvent<HTMLButtonElement>) {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
  }

  return (
    <section id="work" className="stg relative z-10 -mt-10 px-3 sm:px-5">
      <style>{css}</style>
      <div className="stg-grain relative overflow-hidden rounded-[2.25rem] bg-ink px-4 pb-6 pt-20 text-ink-foreground sm:px-8 sm:pt-28">
        <div className="mx-auto max-w-7xl">
          <p className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em] text-ink-muted">
            <span className="h-1.5 w-1.5 rounded-full bg-live" /> Selected work · {String(doors.length).padStart(2, "0")}
          </p>
          <h2 className="mt-6 max-w-4xl text-5xl font-semibold leading-[0.92] tracking-tight sm:text-8xl">
            Work worth <span className="text-ink-muted">opening.</span>
          </h2>
          <ul className="stg-list mt-14 sm:mt-20" onMouseLeave={() => undefined}>
            {doors.map((d, i) => (
              <li key={d.id} data-stg={d.id} className={`stg-item ${hot === i ? "is-hot" : ""}`} onMouseEnter={() => setHot(i)}>
                <button
                  type="button"
                  className="stg-panel"
                  style={{ "--c": d.color } as CSSProperties}
                  onClick={() => setRoomId(d.id)}
                  onFocus={() => setHot(i)}
                  onMouseMove={track}
                  aria-label={`Open ${d.title}`}
                >
                  <span className="stg-mesh" aria-hidden="true"><i /><i /><i /></span>
                  <span className="stg-spot" aria-hidden="true" />
                  <span className="stg-num">{String(i + 1).padStart(2, "0")}</span>
                  <span className="stg-arrow" aria-hidden="true"><ArrowUpRight className="h-5 w-5" /></span>
                  <span className="stg-vert" aria-hidden="true">{d.plaque.join(" ")}</span>
                  <span className="stg-full">
                    <span className="stg-kicker block">{d.kicker}</span>
                    <span className="stg-title block">{d.title}</span>
                    <span className="stg-blurb block">{d.body}</span>
                    <span className="stg-open">Open project</span>
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
      {overlay && <Room overlay={overlay} index={doors.findIndex((d) => d.id === overlay.door.id)} onClose={close} />}
    </section>
  );
}

function Room({ overlay, index, onClose }: { overlay: Overlay; index: number; onClose: () => void }) {
  const { door, box, expanded } = overlay;
  const closeRef = useRef<HTMLButtonElement>(null);
  const [full, setFull] = useState(false);

  useEffect(() => {
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [onClose]);

  useEffect(() => {
    if (!expanded) return setFull(false);
    const t = window.setTimeout(() => setFull(true), reduced() ? 0 : MORPH_MS);
    return () => window.clearTimeout(t);
  }, [expanded]);

  const style: CSSProperties = expanded
    ? { top: 0, left: 0, width: "100vw", height: "100dvh", "--c": door.color } as CSSProperties
    : { top: box.top, left: box.left, width: box.width, height: box.height, "--c": door.color } as CSSProperties;

  let n = 0;
  const d = () => ({ "--d": n++ }) as CSSProperties;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="stg-title"
      className={`stg-room stg-grain ${expanded ? "is-in" : ""} ${full ? "is-full" : ""}`}
      style={style}
    >
      <span className="stg-mesh" aria-hidden="true"><i /><i /><i /></span>
      <span className="stg-bignum" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
      <div className="relative z-10 mx-auto flex min-h-full max-w-6xl flex-col px-6 pb-8 pt-16 sm:px-10 sm:pt-20">
        <div className="stg-in flex items-center justify-between" style={d()}>
          <span className="rounded-full border border-ink-foreground/30 px-4 py-1.5 font-mono text-xs uppercase tracking-[0.18em]">
            {door.plaque.join(" ")}
          </span>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            className="stg-close inline-flex items-center gap-2 rounded-full border border-ink-foreground/30 px-5 py-2.5 text-sm"
          >
            Close <X className="h-4 w-4" />
          </button>
        </div>
        <div className="flex flex-1 flex-col justify-center py-12">
          <p className="stg-in font-mono text-xs uppercase tracking-[0.18em] text-ink-foreground/70" style={d()}>
            {door.kicker}
          </p>
          <h3 id="stg-title" className="mt-5 max-w-4xl text-5xl font-semibold leading-[0.95] tracking-tight sm:text-8xl">
            <span className="stg-mask" style={d()}><span>{door.title}</span></span>
          </h3>
          <p className="stg-in mt-7 max-w-xl text-lg text-ink-foreground/80 sm:text-xl" style={d()}>
            {door.body}
          </p>
          {door.facts && (
            <dl className="stg-in mt-10 grid gap-px overflow-hidden rounded-2xl bg-ink-foreground/20 sm:grid-cols-2" style={d()}>
              {door.facts.map((f) => (
                <div key={f.label} className="stg-fact p-5">
                  <dt className="font-mono text-[0.7rem] uppercase tracking-[0.16em] text-ink-foreground/60">{f.label}</dt>
                  <dd className="mt-2 text-2xl font-semibold">{f.value}</dd>
                </div>
              ))}
            </dl>
          )}
          <ul className="stg-in mt-10 flex flex-wrap gap-2" style={d()}>
            {door.chips.map((c) => (
              <li key={c} className="rounded-full border border-ink-foreground/30 px-4 py-1.5 text-sm backdrop-blur-sm">
                {c}
              </li>
            ))}
          </ul>
          {door.link && (
            <a
              href={door.link.href}
              target="_blank"
              rel="noreferrer"
              className="stg-in stg-cta mt-10 inline-flex w-fit items-center gap-2 rounded-full bg-ink-foreground px-7 py-3.5 text-sm font-medium text-ink"
              style={d()}
            >
              {door.link.label} <ArrowUpRight className="h-4 w-4" />
            </a>
          )}
        </div>
      </div>
    </div>
  );
}

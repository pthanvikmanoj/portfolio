import { useEffect, useRef, useState, type CSSProperties } from "react";
import { ArrowUpRight, X } from "lucide-react";
import { doors, type Door } from "@/lib/portfolio-data";

export function Doors({ roomId, setRoomId }: { roomId: string | null; setRoomId: (id: string | null) => void }) {
  const [swing, setSwing] = useState<string | null>(null);
  const room = doors.find((d) => d.id === roomId) ?? null;

  function enter(id: string) {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setRoomId(id);
      return;
    }
    setSwing(id);
    window.setTimeout(() => setRoomId(id), 520);
  }
  function close() {
    setRoomId(null);
    setSwing(null);
  }

  return (
    <section id="work" className="wall relative -mt-8 pt-24 sm:pt-32">
      <h2 className="sr-only">My work, one door per project</h2>
      <p aria-hidden="true" className="mx-auto max-w-6xl px-5 text-center text-4xl font-bold leading-none tracking-tight sm:text-7xl">
        Magic happens behind the doors
      </p>
      <p className="eyebrow mt-5 text-center text-muted-foreground sm:hidden">Swipe along the wall</p>
      <ul className="wall-track mx-auto mt-12 flex max-w-7xl snap-x gap-8 overflow-x-auto px-8 sm:mt-20 sm:gap-14 sm:px-12 lg:justify-center">
        {doors.map((d) => (
          <li key={d.id} className="w-52 shrink-0 snap-center sm:w-60">
            <button
              type="button"
              onClick={() => enter(d.id)}
              aria-label={`Open the ${d.plaque.join(" ")} door`}
              className={`door-frame ${swing === d.id || roomId === d.id ? "is-open" : ""}`}
              style={{ "--door": d.color } as CSSProperties}
            >
              <span className="door-void" />
              <span className="door-leaf block">
                <span className="door-plaque brass">
                  {d.plaque[0]}
                  <br />
                  {d.plaque[1]}
                </span>
                <span className="door-handle brass" />
                <span className="door-key brass" />
              </span>
            </button>
          </li>
        ))}
      </ul>
      <div className="skirting relative -mt-px" />
      {room && <Room door={room} onClose={close} />}
    </section>
  );
}

function Room({ door, onClose }: { door: Door; onClose: () => void }) {
  const closeRef = useRef<HTMLButtonElement>(null);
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
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="room-title"
      className="room fixed inset-0 z-50 overflow-y-auto text-ink-foreground"
      style={{ background: door.color }}
    >
      <div className="mx-auto flex min-h-full max-w-5xl flex-col px-6 py-8 sm:px-10">
        <div className="flex items-center justify-between">
          <span className="brass rounded-xs px-3 py-1.5 text-xs font-bold uppercase tracking-widest text-ink">
            {door.plaque.join(" ")}
          </span>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            className="inline-flex items-center gap-2 rounded-full border border-ink-foreground/30 px-4 py-2 text-sm transition-colors hover:bg-ink-foreground hover:text-ink"
          >
            Close <X className="h-4 w-4" />
          </button>
        </div>
        <div className="flex flex-1 flex-col justify-center py-14">
          <p className="eyebrow text-ink-foreground/70">{door.kicker}</p>
          <h3 id="room-title" className="mt-5 max-w-3xl text-5xl font-semibold leading-none tracking-tight sm:text-7xl">
            {door.title}
          </h3>
          <p className="mt-6 max-w-xl text-lg text-ink-foreground/80">{door.body}</p>
          {door.facts && (
            <dl className="mt-10 grid gap-px overflow-hidden rounded-2xl border border-ink-foreground/20 bg-ink-foreground/20 sm:grid-cols-2">
              {door.facts.map((f) => (
                <div key={f.label} className="p-5" style={{ background: door.color }}>
                  <dt className="eyebrow text-ink-foreground/60">{f.label}</dt>
                  <dd className="mt-2 text-2xl font-semibold">{f.value}</dd>
                </div>
              ))}
            </dl>
          )}
          <ul className="mt-10 flex flex-wrap gap-2">
            {door.chips.map((c) => (
              <li key={c} className="rounded-full border border-ink-foreground/30 px-4 py-1.5 text-sm">
                {c}
              </li>
            ))}
          </ul>
          {door.link && (
            <a
              href={door.link.href}
              target="_blank"
              rel="noreferrer"
              className="mt-10 inline-flex w-fit items-center gap-2 rounded-full bg-ink-foreground px-6 py-3 text-sm font-medium text-ink"
            >
              {door.link.label} <ArrowUpRight className="h-4 w-4" />
            </a>
          )}
        </div>
      </div>
    </div>
  );
}

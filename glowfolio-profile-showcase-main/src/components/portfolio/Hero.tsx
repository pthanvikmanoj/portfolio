import { useEffect, useState } from "react";
import { ArrowRight, ArrowDown, Pause, Play } from "lucide-react";
import { LOCATION, NAME, PORTRAIT_URL, roles, SHORT_NAME } from "@/lib/portfolio-data";
import { Dot } from "./Reveal";
import { ThemeToggle } from "./ThemeToggle";

const nav = [
  ["#top", "Home"],
  ["#work", "Work"],
  ["#story", "My story"],
  ["#reviews", "Reviews"],
  ["#contact", "Contact"],
] as const;

export function Header() {
  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-border bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-5 sm:px-10">
        <nav aria-label="Main" className="flex min-w-0 gap-4 overflow-x-auto text-sm sm:gap-6 sm:text-base">
          {nav.map(([href, label]) => (
            <a key={href} href={href} className="shrink-0 whitespace-nowrap text-foreground/85 transition-colors hover:text-foreground">
              {label}
            </a>
          ))}
        </nav>
        <div className="flex shrink-0 items-center gap-3">
          <div className="hidden items-center gap-3 rounded-xl border border-border px-4 py-2 text-sm md:flex">
            <span className="text-muted-foreground">Local time</span>
            <span data-clock="time" className="min-w-14 font-medium tabular-nums" />
            <span className="h-1 w-1 rounded-full bg-muted-foreground" />
            <span data-clock="date" className="text-muted-foreground" />
          </div>
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}

function RolePad() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setI((v) => (v + 1) % roles.length), 2600);
    return () => clearInterval(t);
  }, [paused]);
  return (
    <div className="mt-6 flex max-w-xl items-end gap-4 pr-4">
      <div className="pad min-w-0 flex-1 px-6 pb-7 pt-9 sm:px-8">
        <div className="absolute inset-x-6 -top-3 flex justify-between" aria-hidden="true">
          {Array.from({ length: 12 }, (_, k) => (
            <span key={k} className="pad-ring" />
          ))}
        </div>
        <p key={i} className="pad-word text-3xl font-bold leading-tight tracking-tight sm:text-5xl" aria-live="polite">
          {roles[i]}
        </p>
        <p className="eyebrow absolute bottom-2 right-4 text-muted-foreground/70">
          0{i + 1} / 0{roles.length}
        </p>
      </div>
      <button
        type="button"
        onClick={() => setPaused((p) => !p)}
        aria-label={paused ? "Play role animation" : "Pause role animation"}
        className="mb-1 grid h-9 w-9 shrink-0 place-items-center rounded-full border border-border text-muted-foreground transition-colors hover:bg-paper hover:text-foreground"
      >
        {paused ? <Play className="h-3.5 w-3.5" /> : <Pause className="h-3.5 w-3.5" />}
      </button>
    </div>
  );
}

export function Hero({ onOpenSkills }: { onOpenSkills: () => void }) {
  return (
    <section id="top" className="relative z-10 rounded-b-[2rem] bg-background shadow-[0_20px_40px_-20px_oklch(0_0_0/0.25)]">
      <div className="mx-auto grid max-w-7xl items-end gap-10 px-5 pt-28 sm:px-10 lg:min-h-[52rem] lg:grid-cols-[1.15fr_1fr] lg:pt-24">
        <div className="self-center pb-6 lg:pb-24">
          <Dot>Open to internships &amp; entry-level roles</Dot>
          <h1 className="mt-5 text-5xl font-semibold leading-[0.98] tracking-tight sm:text-7xl">
            Hi, I'm {SHORT_NAME}.
            <span className="block text-muted-foreground/80">I am a</span>
          </h1>
          <RolePad />
          <p className="mt-10 max-w-md text-muted-foreground">
            I build clean, dependable server code with Java, Spring Boot and MySQL. B.Tech student,
            team leader, and first-prize winner for a crowd-detection project.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#contact" className="group inline-flex items-center gap-3 rounded-full bg-ink py-1.5 pl-6 pr-1.5 text-sm font-medium text-ink-foreground">
              Hire me
              <span className="grid h-9 w-9 place-items-center rounded-full bg-ink-foreground text-ink transition-transform group-hover:translate-x-0.5">
                <ArrowRight className="h-4 w-4" />
              </span>
            </a>
            <a href="#work" className="inline-flex items-center rounded-full border border-border px-7 py-3 text-sm font-medium transition-colors hover:bg-paper">
              See my work
            </a>
          </div>
        </div>
        <div className="relative mx-auto w-full max-w-md self-end">
          <div className="overflow-hidden rounded-t-full bg-ink">
            <img
              src={PORTRAIT_URL}
              alt={NAME}
              width={1086}
              height={1448}
              fetchPriority="high"
              className="aspect-[4/5] w-full object-cover object-top grayscale"
            />
          </div>
          <button
            type="button"
            onClick={onOpenSkills}
            className="absolute bottom-24 -left-2 rounded-full border border-ink-foreground/20 bg-ink px-4 py-2.5 text-sm font-semibold text-ink-foreground shadow-lg transition-transform hover:-translate-y-0.5 sm:-left-8"
          >
            My ability card
          </button>
        </div>
      </div>
      <div className="border-t border-border">
        <div className="eyebrow mx-auto grid max-w-7xl grid-cols-2 gap-2 px-5 py-5 text-muted-foreground sm:grid-cols-3 sm:px-10">
          <span>Available for work</span>
          <span className="hidden text-center sm:block">{LOCATION}</span>
          <a href="#work" className="flex items-center justify-end gap-2 hover:text-foreground">
            Scroll to explore <ArrowDown className="h-3 w-3" />
          </a>
        </div>
      </div>
    </section>
  );
}

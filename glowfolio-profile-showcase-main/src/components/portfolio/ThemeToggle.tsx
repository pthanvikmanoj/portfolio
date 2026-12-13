import { useEffect, useState, type MouseEvent } from "react";
import { flushSync } from "react-dom";
import { Moon, Sun } from "lucide-react";

const css = `
::view-transition-old(root), ::view-transition-new(root) { animation: none; mix-blend-mode: normal; }
::view-transition-old(root) { z-index: 1; }
::view-transition-new(root) { z-index: 2; }
.theme-btn svg { transition: transform 0.6s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.35s; }
.theme-btn .sun { transform: rotate(0) scale(1); opacity: 1; }
.theme-btn .moon { position: absolute; transform: rotate(-90deg) scale(0.4); opacity: 0; }
.dark .theme-btn .sun { transform: rotate(90deg) scale(0.4); opacity: 0; }
.dark .theme-btn .moon { transform: rotate(0) scale(1); opacity: 1; }
.theme-btn:hover .sun { transform: rotate(40deg) scale(1.1); }
.theme-btn:hover .moon { transform: rotate(-14deg) scale(1.1); }
@media (prefers-reduced-motion: reduce) { .theme-btn svg { transition: none; } }
`;

export function ThemeToggle() {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    setDark(document.documentElement.classList.contains("dark"));
  }, []);

  function apply(next: boolean) {
    const root = document.documentElement;
    root.classList.toggle("dark", next);
    try {
      localStorage.setItem("theme", next ? "dark" : "light");
    } catch {
      /* ignore */
    }
    flushSync(() => setDark(next));
  }

  function toggle(e: MouseEvent<HTMLButtonElement>) {
    const next = !document.documentElement.classList.contains("dark");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const start = (document as Document & { startViewTransition?: (cb: () => void) => { ready: Promise<void> } })
      .startViewTransition;
    if (reduce || !start) {
      apply(next);
      return;
    }
    const r = e.currentTarget.getBoundingClientRect();
    const x = r.left + r.width / 2;
    const y = r.top + r.height / 2;
    const radius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));
    const t = start.call(document, () => apply(next));
    t.ready
      .then(() => {
        document.documentElement.animate(
          { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
          { duration: 750, easing: "cubic-bezier(0.65, 0, 0.35, 1)", pseudoElement: "::view-transition-new(root)" },
        );
      })
      .catch(() => undefined);
  }

  return (
    <>
      <style>{css}</style>
      <button
        type="button"
        onClick={toggle}
        aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
        aria-pressed={dark}
        title={dark ? "Light mode" : "Dark mode"}
        className="theme-btn relative grid h-10 w-10 shrink-0 place-items-center rounded-full border border-border bg-card text-foreground transition-colors hover:bg-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"
      >
        <Sun className="sun h-[1.15rem] w-[1.15rem]" />
        <Moon className="moon h-[1.15rem] w-[1.15rem]" />
      </button>
    </>
  );
}

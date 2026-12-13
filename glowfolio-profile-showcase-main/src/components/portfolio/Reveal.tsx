import { useEffect, useRef, type ReactNode } from "react";

export function Reveal({
  children,
  delay = 0,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e?.isIntersecting) {
          el.classList.add("in");
          io.disconnect();
        }
      },
      { threshold: 0.12 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={ref} className={`reveal ${className}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  );
}

export function Dot({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <p className={`flex items-center gap-2 text-sm text-muted-foreground ${className}`}>
      <span className="h-1.5 w-1.5 rounded-full bg-muted-foreground" />
      {children}
    </p>
  );
}

export function useClock() {
  const ref = useRef<{ time: HTMLSpanElement[]; date: HTMLSpanElement[] }>({ time: [], date: [] });
  useEffect(() => {
    const tick = () => {
      const now = new Date();
      const time = now
        .toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" })
        .replace(" ", "")
        .toLowerCase();
      const date = now.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
      document.querySelectorAll("[data-clock='time']").forEach((n) => (n.textContent = time));
      document.querySelectorAll("[data-clock='date']").forEach((n) => (n.textContent = date));
    };
    tick();
    const t = setInterval(tick, 15000);
    return () => clearInterval(t);
  }, []);
  return ref;
}

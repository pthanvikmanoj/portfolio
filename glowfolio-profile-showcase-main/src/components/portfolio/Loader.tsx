import { useEffect, useState } from "react";
import { loaderPills, SHORT_NAME } from "@/lib/portfolio-data";

export function Loader() {
  const [n, setN] = useState(0);
  useEffect(() => {
    const start = performance.now();
    let raf = 0;
    const step = (t: number) => {
      const p = Math.min(1, (t - start) / 2300);
      setN(Math.round((1 - Math.pow(1 - p, 2)) * 100));
      if (p < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, []);
  return (
    <div className="loader flex flex-col" aria-hidden="true">
      <div className="flex items-center justify-between px-6 py-8 text-sm sm:px-12">
        <span>
          <strong className="font-semibold">{SHORT_NAME} Manoj</strong>
          <span className="text-ink-muted"> · Portfolio</span>
        </span>
        <span className="hidden text-ink-muted sm:block">Java · Spring Boot · MySQL</span>
      </div>
      <div className="flex flex-1 flex-col items-center justify-center">
        {loaderPills.map((p, i) => (
          <div
            key={p.label}
            className={`loader-pill ${p.tone}`}
            style={{ animationDelay: `${i * 0.14}s`, zIndex: i }}
          >
            {p.label}
          </div>
        ))}
      </div>
      <div className="flex items-end justify-between px-6 pb-10 sm:px-12">
        <div>
          <p className="eyebrow text-ink-muted">Opening up the work</p>
          <p className="mt-2 text-7xl font-semibold leading-none tracking-tight tabular-nums sm:text-9xl">
            {String(n).padStart(3, "0")}
          </p>
        </div>
        <div className="mb-3 h-px w-40 bg-ink-foreground/20 sm:w-56">
          <div className="loader-bar h-full bg-brass" />
        </div>
      </div>
    </div>
  );
}

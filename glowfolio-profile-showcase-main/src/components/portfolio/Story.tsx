import { useEffect, useRef, useState } from "react";
import { History } from "lucide-react";
import { story } from "@/lib/portfolio-data";
import { Dot } from "./Reveal";

export function Story() {
  const [active, setActive] = useState(0);
  const items = useRef<(HTMLLIElement | null)[]>([]);
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset["i"] ?? 0));
        }
      },
      { rootMargin: "-40% 0px -50% 0px" },
    );
    items.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);
  const current = story[active] ?? story[0];

  return (
    <section id="story" className="story relative overflow-hidden">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-24 sm:px-10 lg:grid-cols-2 lg:py-40">
        <div className="relative lg:sticky lg:top-32 lg:h-fit">
          <div className="dial -left-24 -top-32 h-[38rem] w-[38rem]" aria-hidden="true" />
          <div className="relative">
            <Dot>My story</Dot>
            <h2 className="mt-2 text-4xl font-semibold tracking-tight sm:text-5xl">Let's go back in time.</h2>
            <p key={current.year + active} className="year-digit mt-4 text-[7rem] font-bold leading-none tracking-tighter tabular-nums sm:text-[11rem]" aria-hidden="true">
              {current.year}
            </p>
            <p className="eyebrow mt-4 font-semibold">{current.when}</p>
            <div className="mt-6 flex items-center gap-3 text-sm">
              <History className="h-4 w-4 text-muted-foreground" />
              <span className="font-semibold tabular-nums">0{active + 1}</span>
              <span className="text-muted-foreground">/ 0{story.length}</span>
              <span className="relative ml-3 h-px w-44 bg-border">
                <span
                  className="absolute inset-y-0 left-0 bg-foreground transition-all duration-500"
                  style={{ width: `${((active + 1) / story.length) * 100}%` }}
                />
              </span>
            </div>
          </div>
        </div>
        <ol className="relative border-l border-foreground/25">
          {story.map((s, i) => (
            <li
              key={s.title}
              data-i={i}
              ref={(el) => {
                items.current[i] = el;
              }}
              className={`relative pb-20 pl-9 transition-opacity duration-500 last:pb-0 ${i === active ? "opacity-100" : "opacity-45"}`}
            >
              <span
                className={`absolute -left-[9px] top-0 h-4 w-4 rounded-full border-4 border-live/30 bg-live transition-transform duration-500 ${i === active ? "scale-100" : "scale-0"}`}
                aria-hidden="true"
              />
              <p className="eyebrow text-muted-foreground">{s.when}</p>
              <h3 className="mt-3 text-3xl font-semibold tracking-tight">{s.title}</h3>
              <p className="mt-1 font-medium text-foreground/80">{s.where}</p>
              <ul className="mt-5 max-w-md space-y-2 text-foreground/90">
                {s.points.map((p) => (
                  <li key={p} className="flex gap-3">
                    <span className="text-muted-foreground">–</span>
                    {p}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

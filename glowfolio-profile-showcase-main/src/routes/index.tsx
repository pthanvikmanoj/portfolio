import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { z } from "zod";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";



export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Thanvik Manoj — Java Backend Developer" },
      { name: "description", content: "Java, Spring Boot & MySQL backend developer. Open to internships and entry-level roles." },
      { property: "og:title", content: "Thanvik Manoj — Java Backend Developer" },
      { property: "og:description", content: "Java, Spring Boot & MySQL backend developer. Open to internships and entry-level roles." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const EMAIL = "pthanvikmanoj22@gmail.com";
const PHONE = "9912704124";
const LINKEDIN = "https://www.linkedin.com/in/thanvik-manoj-parsaboina";
const GITHUB = "https://github.com/pthanvikmanoj";
const PROFILE_PHOTO = "/thanvik_portrait.jpg";

const projects = [
  { name: "Java AI Bot", year: "2026", tag: "Conversational AI", desc: "A Java chatbot that understands FAQ questions in natural language and replies instantly.", stack: ["Java", "Spring Boot", "MySQL", "HTML", "AI Tools"] },
  { name: "Hotel Reservation System", year: "2026", tag: "Booking Platform", desc: "Book rooms in a few clicks while admins manage rooms and availability from one place.", stack: ["Java", "Spring Boot", "MySQL", "HTML", "AI Tools"] },
];
const core = [
  { name: "Java", note: "Core language" },
  { name: "Spring", note: "Framework" },
  { name: "Spring Boot", note: "REST services" },
  { name: "MySQL", note: "Relational data" },
];
const other = ["HTML", "XML", "C", "Electrical", "Computer Knowledge", "MS Office"];
const education = [
  { school: "Abdul Kalam Institute of Technological & Science", what: "B.Tech · JNTUH · Pursuing", where: "Kothagudem", when: "2024 – 2028" },
  { school: "KLR Junior College", what: "Intermediate (12th) · TSBIE · 59.9", where: "Palvancha", when: "2022 – 2024" },
  { school: "Atomic Energy Central School", what: "Matriculation (10th) · CBSE · B", where: "Manuguru", when: "2012 – 2022" },
];
const roles = ["Java Backend Developer", "Spring Boot Engineer", "Team Leader", "Problem Solver"];

function Reveal({ children, delay = 0, className = "" }: { children: ReactNode; delay?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e?.isIntersecting) { el.classList.add("in"); io.disconnect(); } }, { threshold: 0.15 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return <div ref={ref} className={`reveal ${className}`} style={{ transitionDelay: `${delay}ms` }}>{children}</div>;
}

function Eyebrow({ n, children }: { n: string; children: string }) {
  return (
    <div className="mb-14 flex items-center gap-4 text-xs uppercase tracking-[0.3em] text-muted-foreground">
      <span className="font-mono text-gold">{n}</span>
      <span className="h-px w-12 bg-gold/60" />
      <span>{children}</span>
    </div>
  );
}

function RotatingRole() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setI((v) => (v + 1) % roles.length), 2600);
    return () => clearInterval(t);
  }, [paused]);
  return (
    <span className="inline-flex items-center gap-3">
      <span key={i} className="rise inline-block font-serif text-2xl italic text-foreground sm:text-3xl">{roles[i]}</span>
      <button type="button" onClick={() => setPaused((p) => !p)} aria-label={paused ? "Play role animation" : "Pause role animation"} className="grid h-6 w-6 place-items-center rounded-full border border-border text-[10px] text-muted-foreground transition-colors hover:border-gold hover:text-gold">
        {paused ? "▶" : "❚❚"}
      </button>
    </span>
  );
}

function Portrait() {
  return (
    <div className="relative mx-auto aspect-[4/5] w-full max-w-sm">
      <svg viewBox="0 0 200 200" className="spin-slow absolute -right-10 -top-10 z-10 h-32 w-32 text-gold" aria-hidden="true">
        <defs><path id="c" d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0" /></defs>
        <text fontSize="15" letterSpacing="5" fill="currentColor" fontFamily="var(--font-mono)"><textPath href="#c">OPEN TO WORK · JAVA · SPRING BOOT · </textPath></text>
      </svg>
      <div className="absolute inset-0 translate-x-4 translate-y-4 rounded-[2rem] border border-gold/40" />
      <div className="h-full rounded-[2.4rem] border border-border bg-card/80 p-3 shadow-[0_40px_100px_-30px_var(--glow)] backdrop-blur-sm dark:border-gold/30 dark:bg-card">
        <div className="grain relative h-full overflow-hidden rounded-[2rem] ring-1 ring-inset ring-gold/25">
          <img src={PROFILE_PHOTO} alt="Parsaboina Thanvik Manoj" fetchPriority="high" className="ken absolute inset-0 h-full w-full object-cover object-[50%_18%]" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />
        </div>
      </div>
      <div className="absolute -bottom-6 -left-6 z-10 rounded-2xl border border-border bg-card/90 px-5 py-4 shadow-xl backdrop-blur-md">
        <p className="font-serif text-3xl text-gold">1st</p>
        <p className="text-xs text-muted-foreground">Prize · Crowd Detection</p>
      </div>
    </div>
  );
}

function Index() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 20);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  const links = [["#work", "Work"], ["#stack", "Expertise"], ["#journey", "Journey"], ["#feedback", "Reviews"]] as const;

  return (
    <div className="relative min-h-screen overflow-x-hidden">
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10">
        <div className="float absolute -left-40 -top-40 h-[36rem] w-[36rem] rounded-full bg-gold/15 blur-3xl" />
        <div className="float absolute -right-40 top-1/3 h-[30rem] w-[30rem] rounded-full bg-primary/10 blur-3xl" style={{ animationDelay: "-7s" }} />
      </div>

      <nav className={`fixed inset-x-0 top-0 z-30 transition-all duration-500 ${scrolled ? "py-3" : "py-6"}`}>
        <div className={`mx-auto flex max-w-6xl items-center justify-between rounded-full px-6 py-3 transition-all duration-500 ${scrolled ? "mx-4 border border-border bg-background/75 shadow-lg backdrop-blur-xl sm:mx-auto" : ""}`}>
          <a href="#top" className="font-serif text-2xl tracking-tight">Thanvik<span className="text-gold">.</span></a>
          <div className="hidden gap-8 text-sm text-muted-foreground md:flex">
            {links.map(([h, l]) => <a key={h} href={h} className="relative transition-colors hover:text-foreground after:absolute after:-bottom-1 after:left-0 after:h-px after:w-0 after:bg-gold after:transition-all hover:after:w-full">{l}</a>)}
          </div>
          <div className="flex items-center gap-3">
            <ThemeToggle />
            <a href="#contact" className="rounded-full bg-primary px-5 py-2 text-sm font-medium text-primary-foreground transition-transform hover:scale-105">Hire me</a>
          </div>
        </div>
      </nav>

      <header id="top" className="mx-auto grid min-h-screen max-w-6xl items-center gap-16 px-6 pb-20 pt-36 lg:grid-cols-[1.25fr_1fr]">
        <div>
          <div className="rise mb-8 inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-4 py-1.5 text-xs text-muted-foreground backdrop-blur">
            <span className="relative flex h-2 w-2"><span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-gold opacity-75" /><span className="relative inline-flex h-2 w-2 rounded-full bg-gold" /></span>
            Available for internships & entry-level roles
          </div>
          <h1 className="rise font-serif text-6xl leading-[0.92] tracking-tight sm:text-7xl lg:text-8xl" style={{ animationDelay: ".1s" }}>
            Parsaboina<br /><em className="text-gold-gradient pr-2">Thanvik Manoj</em>
          </h1>
          <div className="rise mt-8" style={{ animationDelay: ".25s" }}><RotatingRole /></div>
          <p className="rise mt-6 max-w-lg text-lg leading-relaxed text-muted-foreground" style={{ animationDelay: ".35s" }}>
            I build clean, dependable server code with <span className="text-foreground">Java</span>, <span className="text-foreground">Spring Boot</span> and <span className="text-foreground">MySQL</span>. B.Tech student, team leader, and first‑prize winner for a crowd‑detection project.
          </p>
          <div className="rise mt-10 flex flex-wrap gap-4" style={{ animationDelay: ".45s" }}>
            <a href="#work" className="group inline-flex items-center gap-2 rounded-full bg-gold-gradient px-7 py-3.5 text-sm font-semibold text-primary-foreground shadow-[0_15px_40px_-10px_var(--glow)] transition-transform hover:-translate-y-0.5 dark:text-primary-foreground">
              View my work <span className="transition-transform group-hover:translate-x-1">→</span>
            </a>
            <a href="#contact" className="inline-flex items-center rounded-full border border-border px-7 py-3.5 text-sm font-medium transition-colors hover:border-gold hover:text-gold">Get in touch</a>
          </div>
          <div className="rise mt-14 grid max-w-md grid-cols-3 gap-6 border-t border-border pt-8" style={{ animationDelay: ".55s" }}>
            {[["2+", "Projects"], ["4", "Core skills"], ["3", "Languages"]].map(([n, l]) => (
              <div key={l}><p className="font-serif text-4xl">{n}</p><p className="mt-1 text-xs uppercase tracking-widest text-muted-foreground">{l}</p></div>
            ))}
          </div>
        </div>
        <div className="rise" style={{ animationDelay: ".3s" }}><Portrait /></div>
      </header>

      <div className="border-y border-border bg-surface py-6">
        <div className="flex overflow-hidden">
          <div className="marquee flex shrink-0 gap-12 pr-12 font-serif text-3xl italic text-muted-foreground">
            {[...Array(2)].flatMap((_, k) => ["Java", "Spring Boot", "MySQL", "REST APIs", "Clean Code", "Team Leadership", "AI Tools"].map((s) => (
              <span key={`${k}-${s}`} className="flex items-center gap-12 whitespace-nowrap">{s}<span className="text-gold not-italic">✦</span></span>
            )))}
          </div>
        </div>
      </div>

      <section id="work" className="mx-auto max-w-6xl px-6 py-32">
        <Reveal><Eyebrow n="01">Selected work</Eyebrow></Reveal>
        <Reveal><h2 className="mb-16 max-w-2xl font-serif text-5xl leading-tight sm:text-6xl">Projects crafted with <em className="text-gold">care</em>.</h2></Reveal>
        <div className="grid gap-8 md:grid-cols-2">
          {projects.map((p, i) => (
            <Reveal key={p.name} delay={i * 150}>
              <article className="group relative h-full overflow-hidden rounded-3xl border border-border bg-card p-10 transition-all duration-500 hover:-translate-y-2 hover:border-gold/60 hover:shadow-[0_30px_80px_-30px_var(--glow)]">
                <div className="absolute -right-20 -top-20 h-56 w-56 rounded-full bg-gold/10 blur-2xl transition-transform duration-700 group-hover:scale-150" />
                <div className="relative flex justify-between text-xs uppercase tracking-[0.25em] text-muted-foreground"><span>0{i + 1} — {p.tag}</span><span>{p.year}</span></div>
                <h3 className="relative mt-20 font-serif text-4xl transition-colors group-hover:text-gold">{p.name}</h3>
                <p className="relative mt-4 leading-relaxed text-muted-foreground">{p.desc}</p>
                <div className="relative mt-8 flex flex-wrap gap-2">
                  {p.stack.map((s) => <span key={s} className="rounded-full bg-secondary px-3 py-1 text-xs">{s}</span>)}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section id="stack" className="relative overflow-hidden bg-surface py-32">
        <div className="mx-auto max-w-6xl px-6">
          <Reveal><Eyebrow n="02">Expertise</Eyebrow></Reveal>
          <div className="grid gap-16 lg:grid-cols-[1fr_1.6fr]">
            <Reveal><h2 className="font-serif text-5xl leading-tight sm:text-6xl">The tools I shape <em className="text-gold">ideas</em> with.</h2></Reveal>
            <div>
              <div className="grid grid-cols-2 gap-4">
                {core.map((s, i) => (
                  <Reveal key={s.name} delay={i * 100}>
                    <div className="group rounded-2xl border border-border bg-card p-6 transition-all duration-500 hover:border-gold/60">
                      <span className="font-mono text-xs text-gold">0{i + 1}</span>
                      <p className="mt-6 font-serif text-3xl">{s.name}</p>
                      <p className="mt-1 text-sm text-muted-foreground">{s.note}</p>
                      <span className="mt-5 block h-px w-8 bg-gold transition-all duration-500 group-hover:w-full" />
                    </div>
                  </Reveal>
                ))}
              </div>
              <Reveal delay={200}>
                <p className="mb-4 mt-12 text-xs uppercase tracking-[0.3em] text-muted-foreground">Also comfortable with</p>
                <div className="flex flex-wrap gap-2">
                  {other.map((s) => <span key={s} className="rounded-full border border-border px-4 py-2 text-sm transition-colors hover:border-gold hover:text-gold">{s}</span>)}
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <section id="journey" className="mx-auto max-w-6xl px-6 py-32">
        <Reveal><Eyebrow n="03">Journey</Eyebrow></Reveal>
        <div className="grid gap-16 lg:grid-cols-2">
          <ol className="relative space-y-12 border-l border-gold/40 pl-10">
            {education.map((e, i) => (
              <Reveal key={e.school} delay={i * 120}>
                <li className="relative">
                  <span className="absolute -left-[46px] top-1.5 h-3 w-3 rounded-full border-2 border-gold bg-background" />
                  <p className="text-xs uppercase tracking-[0.25em] text-gold">{e.when}</p>
                  <h3 className="mt-2 font-serif text-2xl">{e.school}</h3>
                  <p className="mt-1 text-muted-foreground">{e.what} · {e.where}</p>
                </li>
              </Reveal>
            ))}
          </ol>
          <div className="space-y-5">
            <Reveal>
              <div className="grain relative overflow-hidden rounded-3xl p-8 text-primary-foreground">
                <img src="/silk_backdrop.jpg" alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-r from-black/80 to-black/30" />
                <div className="relative">
                  <p className="text-xs uppercase tracking-[0.3em] text-gold-soft">Award · 2024</p>
                  <h3 className="mt-3 font-serif text-4xl text-white">1st Prize — Crowd Detection</h3>
                  <p className="mt-2 text-white/70">Mini project that detects crowd density.</p>
                </div>
              </div>
            </Reveal>
            <Reveal delay={120}>
              <a href="https://certx.in/certificate/0270772f-3809-4400-b29b-1e1c61cd0997971797" target="_blank" rel="noreferrer" className="group block rounded-3xl border border-border bg-card p-8 transition-all hover:border-gold/60">
                <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">Certification · 25 Jan 2026 <span className="inline-block transition-transform group-hover:translate-x-1 group-hover:-translate-y-1">↗</span></p>
                <h3 className="mt-3 font-serif text-3xl">Be10X AI Tools</h3>
                <p className="mt-2 text-muted-foreground">Using AI tools effectively for real requirements.</p>
              </a>
            </Reveal>
            <Reveal delay={240}>
              <div className="rounded-3xl border border-border bg-card p-8">
                <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">Interests & languages</p>
                <h3 className="mt-3 font-serif text-3xl">Team Leadership</h3>
                <p className="mt-2 text-muted-foreground">Speaks English, Telugu and Hindi.</p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <Contact />
      <Feedback />

      <footer className="border-t border-border">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 py-10 text-sm text-muted-foreground sm:flex-row">
          <span className="font-serif text-xl text-foreground">Thanvik<span className="text-gold">.</span></span>
          <span>© 2026 Parsaboina Thanvik Manoj · Jaggaram, Aswapuram</span>
          <span className="flex gap-6"><a href={LINKEDIN} target="_blank" rel="noreferrer" className="hover:text-gold">LinkedIn</a><a href={GITHUB} target="_blank" rel="noreferrer" className="hover:text-gold">GitHub</a></span>
        </div>
      </footer>
    </div>
  );
}

const field = "w-full rounded-xl border border-input bg-background/60 px-4 py-3.5 text-sm text-foreground outline-hidden transition-colors placeholder:text-muted-foreground focus:border-gold";

const contactSchema = z.object({
  name: z.string().trim().min(1, "Please add your name").max(100),
  email: z.string().trim().email("Please enter a valid email").max(255),
  company: z.string().trim().max(120),
  message: z.string().trim().min(1, "Please write a message").max(2000),
});

function Contact() {
  const [sent, setSent] = useState(false);
 function Contact() {
  const [sent, setSent] = useState(false);
  const send = useMutation({
    mutationFn: async (v: z.infer<typeof contactSchema> & { trap: string }) => {
      if (v.trap) return;
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: "5df6ac35-7cb0-428a-8fe4-69d2e7854f3f",
          subject: "New recruiter message from your portfolio",
          name: v.name,
          email: v.email,
          company: v.company,
          message: v.message,
        }),
      });
      const data = await res.json();
      if (!data.success) throw new Error("failed");
    },
    onSuccess: () => setSent(true),
    onError: () => toast.error("Couldn't send right now — please email me directly."),
  });
  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const r = contactSchema.safeParse(Object.fromEntries(fd));
    if (!r.success) { toast.error(r.error.issues[0]?.message ?? "Check the form"); return; }
    send.mutate({ ...r.data, trap: String(fd.get("website") ?? "") });
  }
  return (
    <section id="contact" className="px-4 py-16 sm:px-6">
      <div className="mx-auto grid max-w-6xl gap-12 rounded-[2.5rem] border border-border bg-card p-8 shadow-[0_40px_120px_-40px_var(--glow)] sm:p-14 lg:grid-cols-2">
        <Reveal>
          <p className="text-xs uppercase tracking-[0.3em] text-gold">04 — For recruiters</p>
          <h2 className="mt-6 font-serif text-6xl leading-none sm:text-7xl">Got a role?<br /><em className="text-gold-gradient pr-1">Let's talk.</em></h2>
          <div className="mt-12 space-y-4 text-sm">
            {[[`mailto:${EMAIL}`, "Email", EMAIL], [`tel:+91${PHONE}`, "Phone", `+91 ${PHONE}`], [LINKEDIN, "LinkedIn", "thanvik-manoj-parsaboina"], [GITHUB, "GitHub", "pthanvikmanoj"]].map(([h, l, v]) => (
              <a key={l} href={h} target={h?.startsWith("http") ? "_blank" : undefined} rel="noreferrer" className="group grid grid-cols-[6rem_minmax(0,1fr)] items-center border-b border-border pb-4 transition-colors hover:text-gold">
                <span className="text-xs uppercase tracking-widest text-muted-foreground">{l}</span>
                <span className="truncate">{v} <span className="inline-block opacity-0 transition-all group-hover:translate-x-1 group-hover:opacity-100">→</span></span>
              </a>
            ))}
          </div>
        </Reveal>
        <Reveal delay={150}>
          {sent ? (
            <div className="flex h-full flex-col justify-center rounded-3xl border border-gold/50 p-10">
              <p className="font-serif text-4xl text-gold">Thank you.</p>
              <p className="mt-3 text-lg text-muted-foreground">Your message reached me — I'll reply soon.</p>
            </div>
          ) : (
            <form onSubmit={onSubmit} className="space-y-4">
              <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="space-y-2 text-xs text-muted-foreground">Your name<input name="name" maxLength={100} className={field} /></label>
                <label className="space-y-2 text-xs text-muted-foreground">Work email<input name="email" type="email" maxLength={255} className={field} /></label>
              </div>
              <label className="block space-y-2 text-xs text-muted-foreground">Company (optional)<input name="company" maxLength={120} className={field} /></label>
              <label className="block space-y-2 text-xs text-muted-foreground">Message<textarea name="message" rows={5} maxLength={2000} className={field} /></label>
              <button disabled={send.isPending} className="w-full rounded-full bg-primary py-4 text-sm font-semibold text-primary-foreground transition-all hover:-translate-y-0.5 hover:shadow-lg disabled:opacity-50">
                {send.isPending ? "Sending…" : "Send message →"}
              </button>
            </form>
          )}
        </Reveal>
      </div>
    </section>
  );
}

const fbSchema = z.object({
  name: z.string().trim().min(1, "Please add your name").max(80),
  comment: z.string().trim().min(1, "Please write some feedback").max(600),
});

function Feedback() {
  const qc = useQueryClient();
  const [rating, setRating] = useState(5);
  const list = useQuery({
    queryKey: ["feedback"],
    queryFn: async () => {
      const { data, error } = await supabase.from("feedback").select("id,name,rating,comment,created_at").order("created_at", { ascending: false }).limit(30);
      if (error) throw error;
      return data;
    },
  });
  const post = useMutation({
    mutationFn: async (v: { name: string; comment: string; rating: number }) => {
      const { error } = await supabase.from("feedback").insert(v);
      if (error) throw error;
    },
    onSuccess: () => { toast.success("Thanks for the feedback!"); void qc.invalidateQueries({ queryKey: ["feedback"] }); },
    onError: () => toast.error("Couldn't post feedback. Try again."),
  });
  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const r = fbSchema.safeParse(Object.fromEntries(new FormData(form)));
    if (!r.success) { toast.error(r.error.issues[0]?.message ?? "Check the form"); return; }
    post.mutate({ ...r.data, rating }, { onSuccess: () => form.reset() });
  }
  const items = list.data ?? [];
  const avg = items.length ? (items.reduce((a, b) => a + b.rating, 0) / items.length).toFixed(1) : "—";
  return (
    <section id="feedback" className="mx-auto max-w-6xl px-6 py-32">
      <Reveal><Eyebrow n="05">Reviews</Eyebrow></Reveal>
      <div className="grid gap-16 lg:grid-cols-[1fr_1.3fr]">
        <Reveal>
          <h2 className="font-serif text-5xl leading-tight">Kind words & <em className="text-gold">honest</em> feedback.</h2>
          <p className="mt-4 text-sm text-muted-foreground">Average <span className="font-serif text-2xl text-gold">{avg}</span> / 5 · {items.length} reviews</p>
          <form onSubmit={onSubmit} className="mt-10 space-y-4">
            <div className="flex gap-1" role="radiogroup" aria-label="Rating">
              {[1, 2, 3, 4, 5].map((n) => (
                <button type="button" key={n} role="radio" aria-checked={rating === n} aria-label={`${n} stars`} onClick={() => setRating(n)} className={`text-3xl transition-all hover:scale-125 ${n <= rating ? "text-gold" : "text-border"}`}>★</button>
              ))}
            </div>
            <input name="name" placeholder="Your name" aria-label="Your name" maxLength={80} className={field} />
            <textarea name="comment" placeholder="Your feedback" aria-label="Your feedback" rows={4} maxLength={600} className={field} />
            <button disabled={post.isPending} className="rounded-full border border-gold px-8 py-3 text-sm font-medium text-gold transition-colors hover:bg-gold hover:text-primary-foreground disabled:opacity-50">
              {post.isPending ? "Posting…" : "Post feedback"}
            </button>
          </form>
        </Reveal>
        <div className="max-h-[600px] space-y-4 overflow-y-auto pr-2">
          {list.isLoading && <p className="text-sm text-muted-foreground">Loading…</p>}
          {!list.isLoading && items.length === 0 && <p className="rounded-3xl border border-dashed border-border p-10 text-center font-serif text-2xl italic text-muted-foreground">No reviews yet — be the first.</p>}
          {items.map((f) => (
            <div key={f.id} className="rounded-3xl border border-border bg-card p-6 transition-colors hover:border-gold/50">
              <div className="flex items-center justify-between gap-4"><span className="font-medium">{f.name}</span><span className="text-gold">{"★".repeat(f.rating)}</span></div>
              <p className="mt-3 font-serif text-xl leading-snug">“{f.comment}”</p>
              <p className="mt-4 text-xs text-muted-foreground">{new Date(f.created_at).toLocaleDateString()}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ThemeToggle() {
  const [dark, setDark] = useState(true);
  useEffect(() => { setDark(document.documentElement.classList.contains("dark")); }, []);
  function toggle() {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
    try { localStorage.setItem("theme", next ? "dark" : "light"); } catch { /* ignore */ }
  }
  return (
    <button type="button" onClick={toggle} aria-label={dark ? "Switch to light mode" : "Switch to dark mode"} className="relative h-8 w-14 rounded-full border border-border bg-secondary transition-colors hover:border-gold">
      <span className={`absolute top-1 grid h-6 w-6 place-items-center rounded-full bg-gold-gradient text-xs text-primary-foreground shadow transition-all duration-500 ${dark ? "left-7" : "left-1"}`}>{dark ? "☾" : "☀"}</span>
    </button>
  );
}

import { useState, type FormEvent } from "react";
import { useMutation } from "@tanstack/react-query";
import { ArrowRight, ArrowUp } from "lucide-react";
import { toast } from "sonner";
import { z } from "zod";
import { doors, EMAIL, GITHUB, LINKEDIN, LOCATION, NAME, PHONE } from "@/lib/portfolio-data";

const schema = z.object({
  name: z.string().trim().min(1, "Please add your name").max(100),
  email: z.string().trim().email("Please enter a valid email").max(255),
  company: z.string().trim().max(120),
  message: z.string().trim().min(1, "Please write a message").max(2000),
});

const field =
  "mt-2 w-full rounded-xl border border-ink-foreground/20 bg-ink-foreground/5 px-4 py-3.5 text-sm text-ink-foreground outline-hidden transition-colors focus:border-ink-foreground";
const label = "block text-xs text-ink-muted";

export function Contact({ onOpenDoor }: { onOpenDoor: (id: string) => void }) {
  const [sent, setSent] = useState(false);
  const send = useMutation({
    mutationFn: async (v: z.infer<typeof schema> & { trap: string }) => {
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
    const r = schema.safeParse(Object.fromEntries(fd));
    if (!r.success) {
      toast.error(r.error.issues[0]?.message ?? "Check the form");
      return;
    }
    send.mutate({ ...r.data, trap: String(fd.get("website") ?? "") });
  }
  const links = [
    [`mailto:${EMAIL}`, "Email", EMAIL],
    [`tel:+91${PHONE}`, "Phone", `+91 ${PHONE}`],
    [LINKEDIN, "LinkedIn", "thanvik-manoj-parsaboina"],
    [GITHUB, "GitHub", "pthanvikmanoj"],
  ] as const;

  return (
    <footer id="contact" className="rounded-t-[2rem] bg-ink text-ink-foreground">
      <div className="mx-auto max-w-7xl px-5 pb-10 pt-20 sm:px-10 sm:pt-28">
        <p className="eyebrow flex items-center gap-2 text-ink-muted">
          <span className="h-1.5 w-1.5 rounded-full bg-live" /> Available for new work
        </p>
        <h2 className="mt-5 text-5xl font-semibold leading-[0.95] tracking-tight sm:text-8xl">
          Got a role?
          <span className="block text-ink-muted">Let's make it happen.</span>
        </h2>
        <div className="mt-12 grid gap-14 lg:grid-cols-2">
          <div>
            <p className="max-w-sm text-ink-foreground/75">
              I'm open to internships and entry-level roles in Java backend development. Tell me
              about the role and I'll get back to you.
            </p>
            <ul className="mt-10 text-sm">
              {links.map(([href, l, v]) => (
                <li key={l}>
                  <a
                    href={href}
                    target={href.startsWith("http") ? "_blank" : undefined}
                    rel="noreferrer"
                    className="grid grid-cols-[6rem_minmax(0,1fr)] items-center border-b border-ink-foreground/15 py-4 transition-colors hover:text-brass"
                  >
                    <span className="eyebrow text-ink-muted">{l}</span>
                    <span className="truncate">{v}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
          {sent ? (
            <div role="status" className="flex flex-col justify-center rounded-3xl border border-ink-foreground/20 p-10">
              <p className="text-4xl font-semibold">Thank you.</p>
              <p className="mt-3 text-lg text-ink-muted">Your message reached me — I'll reply soon.</p>
            </div>
          ) : (
            <form onSubmit={onSubmit} className="space-y-4">
              <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
              <div className="grid gap-4 sm:grid-cols-2">
                <label className={label}>
                  Your name
                  <input name="name" maxLength={100} className={field} />
                </label>
                <label className={label}>
                  Work email
                  <input name="email" type="email" maxLength={255} className={field} />
                </label>
              </div>
              <label className={label}>
                Company (optional)
                <input name="company" maxLength={120} className={field} />
              </label>
              <label className={label}>
                Message
                <textarea name="message" rows={5} maxLength={2000} className={field} />
              </label>
              <button
                disabled={send.isPending}
                className="group inline-flex items-center gap-3 rounded-full bg-ink-foreground py-1.5 pl-6 pr-1.5 text-sm font-medium text-ink disabled:opacity-50"
              >
                {send.isPending ? "Sending…" : "Send message"}
                <span className="grid h-9 w-9 place-items-center rounded-full bg-ink text-ink-foreground">
                  <ArrowRight className="h-4 w-4" />
                </span>
              </button>
            </form>
          )}
        </div>

        <div className="mt-20 grid gap-10 border-t border-ink-foreground/15 pt-8 text-sm sm:grid-cols-[2fr_1fr_1fr]">
          <div>
            <p className="eyebrow text-ink-muted">Work</p>
            <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2">
              {doors.map((d) => (
                <li key={d.id}>
                  <a href="#work" onClick={() => onOpenDoor(d.id)} className="hover:text-brass">
                    {d.plaque.join(" ")}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="eyebrow text-ink-muted">Navigate</p>
            <ul className="mt-4 space-y-2">
              <li><a href="#top" className="hover:text-brass">Home</a></li>
              <li><a href="#story" className="hover:text-brass">My story</a></li>
              <li><a href="#reviews" className="hover:text-brass">Reviews</a></li>
            </ul>
          </div>
          <div>
            <p className="eyebrow text-ink-muted">Status</p>
            <ul className="mt-4 space-y-2 text-ink-foreground/85">
              <li>Available for work</li>
              <li>{LOCATION}</li>
              <li>Local time <span data-clock="time" className="tabular-nums" /></li>
            </ul>
          </div>
        </div>
        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 text-xs text-ink-muted">
          <span>© 2026 {NAME}.</span>
          <a href="#top" className="inline-flex items-center gap-1 hover:text-ink-foreground">
            Back to top <ArrowUp className="h-3 w-3" />
          </a>
        </div>
      </div>
    </footer>
  );
}
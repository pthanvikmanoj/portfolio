import { useState, type FormEvent } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Star } from "lucide-react";
import { toast } from "sonner";
import { z } from "zod";
import { supabase } from "@/integrations/supabase/client";
import { Dot, Reveal } from "./Reveal";

const schema = z.object({
  name: z.string().trim().min(1, "Please add your name").max(80),
  comment: z.string().trim().min(1, "Please write some feedback").max(600),
});

const field =
  "w-full rounded-xl border border-input bg-paper px-4 py-3.5 text-sm outline-hidden transition-colors placeholder:text-muted-foreground focus:border-foreground";

function Stars({ n }: { n: number }) {
  return (
    <span className="flex gap-0.5" aria-label={`${n} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((k) => (
        <Star key={k} className={`h-4 w-4 ${k <= n ? "fill-foreground text-foreground" : "text-border"}`} />
      ))}
    </span>
  );
}

export function Reviews() {
  const qc = useQueryClient();
  const [rating, setRating] = useState(5);
  const list = useQuery({
    queryKey: ["feedback"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("feedback")
        .select("id,name,rating,comment,created_at")
        .order("created_at", { ascending: false })
        .limit(30);
      if (error) throw error;
      return data;
    },
  });
  const post = useMutation({
    mutationFn: async (v: { name: string; comment: string; rating: number }) => {
      const { error } = await supabase.from("feedback").insert(v);
      if (error) throw error;
    },
    onSuccess: () => {
      toast.success("Thanks for the feedback!");
      void qc.invalidateQueries({ queryKey: ["feedback"] });
    },
    onError: () => toast.error("Couldn't post feedback. Try again."),
  });
  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const r = schema.safeParse(Object.fromEntries(new FormData(form)));
    if (!r.success) {
      toast.error(r.error.issues[0]?.message ?? "Check the form");
      return;
    }
    post.mutate({ ...r.data, rating }, { onSuccess: () => form.reset() });
  }
  const items = list.data ?? [];
  const avg = items.length ? (items.reduce((a, b) => a + b.rating, 0) / items.length).toFixed(1) : "—";

  return (
    <section id="reviews" className="bg-background">
      <div className="mx-auto grid max-w-7xl gap-14 px-5 py-24 sm:px-10 lg:grid-cols-[1fr_1.2fr] lg:py-32">
        <Reveal>
          <Dot>Reviews</Dot>
          <h2 className="mt-2 text-4xl font-semibold tracking-tight sm:text-5xl">
            Kind words &amp; <span className="text-muted-foreground">honest feedback.</span>
          </h2>
          <p className="eyebrow mt-5 text-muted-foreground">
            Average {avg} / 5 · {items.length} reviews
          </p>
          <form onSubmit={onSubmit} className="mt-9 space-y-4">
            <div className="flex gap-1" role="radiogroup" aria-label="Rating">
              {[1, 2, 3, 4, 5].map((n) => (
                <button
                  type="button"
                  key={n}
                  role="radio"
                  aria-checked={rating === n}
                  aria-label={`${n} stars`}
                  onClick={() => setRating(n)}
                  className="p-1 transition-transform hover:scale-110"
                >
                  <Star className={`h-7 w-7 ${n <= rating ? "fill-foreground text-foreground" : "text-foreground/25"}`} />
                </button>
              ))}
            </div>
            <input name="name" placeholder="Your name" aria-label="Your name" maxLength={80} className={field} />
            <textarea name="comment" placeholder="Your feedback" aria-label="Your feedback" rows={4} maxLength={600} className={field} />
            <button
              disabled={post.isPending}
              className="rounded-full border border-foreground px-7 py-3 text-sm font-medium transition-colors hover:bg-foreground hover:text-background disabled:opacity-50"
            >
              {post.isPending ? "Posting…" : "Post feedback"}
            </button>
          </form>
        </Reveal>
        <div className="max-h-[36rem] space-y-4 overflow-y-auto pr-1">
          {list.isLoading && <p className="text-sm text-muted-foreground">Loading…</p>}
          {list.isError && <p className="text-sm text-muted-foreground">Reviews couldn't load right now.</p>}
          {list.isSuccess && items.length === 0 && (
            <p className="rounded-3xl border border-dashed border-foreground/25 p-12 text-center text-2xl font-medium text-muted-foreground">
              No reviews yet — be the first.
            </p>
          )}
          {items.map((f) => (
            <article key={f.id} className="rounded-3xl bg-paper p-6">
              <div className="flex items-center justify-between gap-4">
                <span className="min-w-0 truncate font-semibold">{f.name}</span>
                <Stars n={f.rating} />
              </div>
              <p className="mt-3 text-lg leading-snug">“{f.comment}”</p>
              <p className="eyebrow mt-4 text-muted-foreground">{new Date(f.created_at).toLocaleDateString("en-GB")}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

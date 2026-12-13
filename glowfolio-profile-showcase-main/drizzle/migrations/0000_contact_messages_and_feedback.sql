CREATE TABLE public.contact_messages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL CHECK (char_length(name) BETWEEN 1 AND 100),
  email text NOT NULL CHECK (char_length(email) BETWEEN 3 AND 255),
  company text CHECK (char_length(company) <= 120),
  message text NOT NULL CHECK (char_length(message) BETWEEN 1 AND 2000),
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT ALL ON public.contact_messages TO service_role;
ALTER TABLE public.contact_messages ENABLE ROW LEVEL SECURITY;

CREATE TABLE public.feedback (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL CHECK (char_length(name) BETWEEN 1 AND 80),
  rating int NOT NULL CHECK (rating BETWEEN 1 AND 5),
  comment text NOT NULL CHECK (char_length(comment) BETWEEN 1 AND 600),
  is_visible boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX feedback_visible_created_idx ON public.feedback (created_at DESC) WHERE is_visible;
GRANT SELECT ON public.feedback TO anon, authenticated;
GRANT INSERT (name, rating, comment) ON public.feedback TO anon, authenticated;
GRANT ALL ON public.feedback TO service_role;
ALTER TABLE public.feedback ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Anyone can read visible feedback" ON public.feedback FOR SELECT TO anon, authenticated USING (is_visible = true);
CREATE POLICY "Anyone can post valid feedback" ON public.feedback FOR INSERT TO anon, authenticated WITH CHECK (
  char_length(btrim(name)) BETWEEN 1 AND 80 AND rating BETWEEN 1 AND 5 AND char_length(btrim(comment)) BETWEEN 1 AND 600);
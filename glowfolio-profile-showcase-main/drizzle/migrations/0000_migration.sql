CREATE TABLE public.contact_messages (id uuid PRIMARY KEY DEFAULT gen_random_uuid(), name text NOT NULL CHECK (char_length(name) BETWEEN 1 AND 100), email text NOT NULL CHECK (char_length(email) BETWEEN 3 AND 255), company text CHECK (char_length(company) <= 120), message text NOT NULL CHECK (char_length(message) BETWEEN 1 AND 2000), created_at timestamptz NOT NULL DEFAULT now());
GRANT INSERT ON public.contact_messages TO anon, authenticated;
GRANT ALL ON public.contact_messages TO service_role;
ALTER TABLE public.contact_messages ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Anyone can send a valid message" ON public.contact_messages FOR INSERT TO anon, authenticated WITH CHECK (
  char_length(btrim(name)) BETWEEN 1 AND 100 AND char_length(email) BETWEEN 3 AND 255
  AND email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$' AND (company IS NULL OR char_length(company) <= 120)
  AND char_length(btrim(message)) BETWEEN 1 AND 2000);
CREATE TABLE public.feedback (id uuid PRIMARY KEY DEFAULT gen_random_uuid(), name text NOT NULL CHECK (char_length(name) BETWEEN 1 AND 80), rating int NOT NULL CHECK (rating BETWEEN 1 AND 5), comment text NOT NULL CHECK (char_length(comment) BETWEEN 1 AND 600), created_at timestamptz NOT NULL DEFAULT now());
CREATE INDEX feedback_created_at_idx ON public.feedback (created_at DESC);
GRANT SELECT, INSERT ON public.feedback TO anon, authenticated;
GRANT ALL ON public.feedback TO service_role;
ALTER TABLE public.feedback ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Anyone can read feedback" ON public.feedback FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "Anyone can post valid feedback" ON public.feedback FOR INSERT TO anon, authenticated WITH CHECK (
  char_length(btrim(name)) BETWEEN 1 AND 80 AND rating BETWEEN 1 AND 5 AND char_length(btrim(comment)) BETWEEN 1 AND 600);
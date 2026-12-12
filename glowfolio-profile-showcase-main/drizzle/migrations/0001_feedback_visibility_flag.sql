ALTER TABLE public.feedback ADD COLUMN IF NOT EXISTS is_visible boolean NOT NULL DEFAULT true;
DROP POLICY IF EXISTS "Anyone can read feedback" ON public.feedback;
CREATE POLICY "Anyone can read visible feedback" ON public.feedback FOR SELECT TO anon, authenticated USING (is_visible = true);
CREATE INDEX IF NOT EXISTS feedback_visible_created_idx ON public.feedback (created_at DESC) WHERE is_visible;
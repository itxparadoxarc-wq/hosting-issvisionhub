
CREATE TABLE public.plan_requests (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name TEXT NOT NULL,
  email TEXT NOT NULL,
  website TEXT,
  company TEXT,
  plan TEXT NOT NULL,
  message TEXT,
  status TEXT NOT NULL DEFAULT 'new',
  admin_notes TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

GRANT INSERT ON public.plan_requests TO anon, authenticated;
GRANT SELECT, UPDATE, DELETE ON public.plan_requests TO authenticated;
GRANT ALL ON public.plan_requests TO service_role;

ALTER TABLE public.plan_requests ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can submit a plan request"
  ON public.plan_requests FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

CREATE POLICY "Admins can view plan requests"
  ON public.plan_requests FOR SELECT
  TO authenticated
  USING (public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Admins can update plan requests"
  ON public.plan_requests FOR UPDATE
  TO authenticated
  USING (public.has_role(auth.uid(), 'admin'))
  WITH CHECK (public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Admins can delete plan requests"
  ON public.plan_requests FOR DELETE
  TO authenticated
  USING (public.has_role(auth.uid(), 'admin'));

CREATE TRIGGER set_plan_requests_updated_at
  BEFORE UPDATE ON public.plan_requests
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

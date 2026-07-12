
-- Extend hosting_plans with marketing fields
ALTER TABLE public.hosting_plans
  ADD COLUMN IF NOT EXISTS tagline text,
  ADD COLUMN IF NOT EXISTS features jsonb NOT NULL DEFAULT '[]'::jsonb,
  ADD COLUMN IF NOT EXISTS highlight boolean NOT NULL DEFAULT false,
  ADD COLUMN IF NOT EXISTS price_label text,
  ADD COLUMN IF NOT EXISTS cadence text NOT NULL DEFAULT '/month';

-- Public read of active plans (landing page needs this)
DROP POLICY IF EXISTS "Anyone can view active plans" ON public.hosting_plans;
CREATE POLICY "Anyone can view active plans"
  ON public.hosting_plans FOR SELECT
  USING (is_active = true);

-- Admins can manage
DROP POLICY IF EXISTS "Admins manage plans" ON public.hosting_plans;
CREATE POLICY "Admins manage plans"
  ON public.hosting_plans FOR ALL
  TO authenticated
  USING (public.has_role(auth.uid(), 'admin'))
  WITH CHECK (public.has_role(auth.uid(), 'admin'));

GRANT SELECT ON public.hosting_plans TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.hosting_plans TO authenticated;

-- Reseed plans to match the canonical catalog (PKR pricing)
DELETE FROM public.hosting_plans;
INSERT INTO public.hosting_plans (slug, name, description, price_monthly, currency, sort_order, is_active, tagline, features, highlight, price_label, cadence)
VALUES
  ('starter','Starter','For a professional single-site presence.',4999,'PKR',1,true,
    'For a professional single-site presence.',
    '["1 website hosted","Automatic SSL","Custom domain","Monthly uptime report","Email support"]'::jsonb,
    false,'PKR 4,999','/month'),
  ('business','Business','For growing brands that need more.',9999,'PKR',2,true,
    'For growing brands that need more.',
    '["Up to 3 websites","Priority deployments","Automatic SSL & backups","Uptime monitoring","Priority support (24h)"]'::jsonb,
    true,'PKR 9,999','/month'),
  ('enterprise','Enterprise','For large sites & custom SLAs.',0,'PKR',3,true,
    'For large sites & custom SLAs.',
    '["Unlimited websites","Dedicated success manager","Custom SLA & uptime guarantee","White-glove support","Priority incident response"]'::jsonb,
    false,'Custom','');

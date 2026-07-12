ALTER TABLE public.profiles
  ADD COLUMN IF NOT EXISTS email text;

ALTER TABLE public.access_codes
  ADD COLUMN IF NOT EXISTS email text,
  ADD COLUMN IF NOT EXISTS full_name text,
  ADD COLUMN IF NOT EXISTS company text,
  ADD COLUMN IF NOT EXISTS phone text,
  ADD COLUMN IF NOT EXISTS whatsapp text,
  ADD COLUMN IF NOT EXISTS client_domain text,
  ADD COLUMN IF NOT EXISTS vercel_project_name text,
  ADD COLUMN IF NOT EXISTS plan_label text,
  ADD COLUMN IF NOT EXISTS monthly_amount_cents integer,
  ADD COLUMN IF NOT EXISTS currency text DEFAULT 'PKR',
  ADD COLUMN IF NOT EXISTS billing_start_date date;

GRANT SELECT, INSERT, UPDATE, DELETE ON public.profiles TO authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.user_roles TO authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.invoices TO authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.access_codes TO authenticated;

DROP POLICY IF EXISTS "Users can read their own role" ON public.user_roles;
DROP POLICY IF EXISTS "Admins can manage roles" ON public.user_roles;
DROP POLICY IF EXISTS "Users read own role and admins read all roles" ON public.user_roles;
DROP POLICY IF EXISTS "Own role read" ON public.user_roles;

CREATE POLICY "Users read own role and admins read all roles"
ON public.user_roles
FOR SELECT
TO authenticated
USING (user_id = auth.uid() OR public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Admins can manage roles"
ON public.user_roles
FOR ALL
TO authenticated
USING (public.has_role(auth.uid(), 'admin'))
WITH CHECK (public.has_role(auth.uid(), 'admin'));

DROP POLICY IF EXISTS "Admin profile insert" ON public.profiles;
DROP POLICY IF EXISTS "Admin profile delete" ON public.profiles;

CREATE POLICY "Admin profile insert"
ON public.profiles
FOR INSERT
TO authenticated
WITH CHECK (public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Admin profile delete"
ON public.profiles
FOR DELETE
TO authenticated
USING (public.has_role(auth.uid(), 'admin'));

CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path TO 'public'
AS $function$
DECLARE
  _code text := upper(trim(NEW.raw_user_meta_data->>'access_code'));
  _requested_role app_role := 'client';
  _found_id uuid;
  _found_role app_role;
  _code_email text;
  _code_full_name text;
  _code_company text;
  _code_phone text;
  _code_whatsapp text;
  _code_domain text;
  _code_vercel text;
  _code_plan text;
  _code_amount integer;
  _code_currency text;
  _code_billing_start date;
BEGIN
  IF _code IS NULL OR length(_code) = 0 THEN
    RAISE EXCEPTION 'An access code is required to sign up';
  END IF;

  SELECT
    id, role, email, full_name, company, phone, whatsapp, client_domain,
    vercel_project_name, plan_label, monthly_amount_cents, currency, billing_start_date
  INTO
    _found_id, _found_role, _code_email, _code_full_name, _code_company, _code_phone,
    _code_whatsapp, _code_domain, _code_vercel, _code_plan, _code_amount,
    _code_currency, _code_billing_start
  FROM public.access_codes
  WHERE code = _code
    AND used_at IS NULL
    AND (expires_at IS NULL OR expires_at > now())
  LIMIT 1;

  IF _found_id IS NULL THEN
    RAISE EXCEPTION 'Invalid or expired access code';
  END IF;

  IF _code_email IS NOT NULL AND lower(_code_email) <> lower(NEW.email) THEN
    RAISE EXCEPTION 'This access code is assigned to a different email';
  END IF;

  _requested_role := _found_role;

  UPDATE public.access_codes
  SET used_at = now(), used_by = NEW.id
  WHERE id = _found_id;

  INSERT INTO public.profiles (
    id, email, full_name, company, phone, whatsapp, client_domain,
    vercel_project_name, plan_label, monthly_amount_cents, currency,
    billing_start_date, next_billing_date, billing_status
  )
  VALUES (
    NEW.id,
    NEW.email,
    COALESCE(NULLIF(_code_full_name, ''), NEW.raw_user_meta_data->>'full_name'),
    COALESCE(NULLIF(_code_company, ''), NEW.raw_user_meta_data->>'company'),
    _code_phone,
    _code_whatsapp,
    COALESCE(NULLIF(_code_domain, ''), NEW.raw_user_meta_data->>'client_domain'),
    _code_vercel,
    _code_plan,
    _code_amount,
    COALESCE(_code_currency, 'PKR'),
    _code_billing_start,
    _code_billing_start,
    CASE WHEN _code_plan IS NOT NULL OR _code_amount IS NOT NULL THEN 'active' ELSE NULL END
  )
  ON CONFLICT (id) DO UPDATE SET
    email = EXCLUDED.email,
    full_name = EXCLUDED.full_name,
    company = EXCLUDED.company,
    phone = EXCLUDED.phone,
    whatsapp = EXCLUDED.whatsapp,
    client_domain = EXCLUDED.client_domain,
    vercel_project_name = EXCLUDED.vercel_project_name,
    plan_label = EXCLUDED.plan_label,
    monthly_amount_cents = EXCLUDED.monthly_amount_cents,
    currency = EXCLUDED.currency,
    billing_start_date = EXCLUDED.billing_start_date,
    next_billing_date = EXCLUDED.next_billing_date,
    billing_status = EXCLUDED.billing_status;

  INSERT INTO public.user_roles (user_id, role)
  VALUES (NEW.id, _requested_role)
  ON CONFLICT (user_id, role) DO NOTHING;

  RETURN NEW;
END;
$function$;

UPDATE public.profiles p
SET email = u.email
FROM auth.users u
WHERE p.id = u.id
  AND p.email IS NULL;
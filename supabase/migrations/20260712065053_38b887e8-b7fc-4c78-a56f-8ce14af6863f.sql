
-- 1) Wipe accounts (cascades to profiles/user_roles/invoices/etc via FK ON DELETE CASCADE)
DELETE FROM auth.users;
DELETE FROM public.profiles;
DELETE FROM public.user_roles;

-- 2) Access codes table
CREATE TABLE IF NOT EXISTS public.access_codes (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  code text NOT NULL UNIQUE,
  role app_role NOT NULL,
  notes text,
  created_by uuid REFERENCES auth.users(id) ON DELETE SET NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  expires_at timestamptz,
  used_at timestamptz,
  used_by uuid REFERENCES auth.users(id) ON DELETE SET NULL
);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.access_codes TO authenticated;
GRANT ALL ON public.access_codes TO service_role;
ALTER TABLE public.access_codes ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "admins manage access codes" ON public.access_codes;
CREATE POLICY "admins manage access codes" ON public.access_codes
  FOR ALL TO authenticated
  USING (public.has_role(auth.uid(), 'admin'))
  WITH CHECK (public.has_role(auth.uid(), 'admin'));

-- 3) Updated new-user trigger: consumes access_code from raw_user_meta_data
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path TO 'public'
AS $function$
DECLARE
  _code text := NEW.raw_user_meta_data->>'access_code';
  _admin_provisioned boolean := COALESCE((NEW.raw_user_meta_data->>'admin_provisioned')::boolean, false);
  _requested_role app_role := 'client';
  _found_id uuid;
  _found_role app_role;
BEGIN
  INSERT INTO public.profiles (id, full_name, company, client_domain)
  VALUES (
    NEW.id,
    NEW.raw_user_meta_data->>'full_name',
    NEW.raw_user_meta_data->>'company',
    NEW.raw_user_meta_data->>'client_domain'
  );

  IF _admin_provisioned AND (NEW.raw_user_meta_data->>'role') IN ('admin','client') THEN
    -- Server-side admin API creations set admin_provisioned=true and choose the role explicitly.
    _requested_role := (NEW.raw_user_meta_data->>'role')::app_role;
  ELSIF _code IS NOT NULL AND length(_code) > 0 THEN
    SELECT id, role INTO _found_id, _found_role
    FROM public.access_codes
    WHERE code = _code
      AND used_at IS NULL
      AND (expires_at IS NULL OR expires_at > now())
    LIMIT 1;
    IF _found_id IS NULL THEN
      RAISE EXCEPTION 'Invalid or expired access code';
    END IF;
    _requested_role := _found_role;
    UPDATE public.access_codes
    SET used_at = now(), used_by = NEW.id
    WHERE id = _found_id;
  ELSE
    -- No code, no admin provisioning → block public sign-ups without a code
    RAISE EXCEPTION 'An access code is required to sign up';
  END IF;

  INSERT INTO public.user_roles (user_id, role) VALUES (NEW.id, _requested_role);
  RETURN NEW;
END;
$function$;

-- 4) Seed default admin account
DO $$
DECLARE
  _admin_id uuid := gen_random_uuid();
BEGIN
  INSERT INTO auth.users (
    instance_id, id, aud, role, email, encrypted_password,
    email_confirmed_at, created_at, updated_at,
    raw_app_meta_data, raw_user_meta_data, is_super_admin
  ) VALUES (
    '00000000-0000-0000-0000-000000000000',
    _admin_id,
    'authenticated', 'authenticated',
    'basitk7003@gmail.com',
    crypt('Bk@42435192', gen_salt('bf')),
    now(), now(), now(),
    '{"provider":"email","providers":["email"]}'::jsonb,
    '{"full_name":"Portal Administrator","role":"admin","admin_provisioned":true}'::jsonb,
    false
  );
  -- Ensure identity row exists for email/password auth
  INSERT INTO auth.identities (id, user_id, identity_data, provider, provider_id, last_sign_in_at, created_at, updated_at)
  VALUES (
    gen_random_uuid(), _admin_id,
    jsonb_build_object('sub', _admin_id::text, 'email', 'basitk7003@gmail.com', 'email_verified', true),
    'email', _admin_id::text, now(), now(), now()
  );
END $$;

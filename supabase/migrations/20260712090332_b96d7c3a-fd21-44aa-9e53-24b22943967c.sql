CREATE OR REPLACE FUNCTION public.current_user_is_admin()
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM public.user_roles
    WHERE user_id = auth.uid()
      AND role = 'admin'
  )
$$;

REVOKE ALL ON FUNCTION public.current_user_is_admin() FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.current_user_is_admin() TO authenticated, service_role;

DROP POLICY IF EXISTS "Users can read their own role" ON public.user_roles;
DROP POLICY IF EXISTS "Own role read" ON public.user_roles;
DROP POLICY IF EXISTS "Admins can manage roles" ON public.user_roles;

CREATE POLICY "Users read own role and admins read all roles"
ON public.user_roles
FOR SELECT
TO authenticated
USING (user_id = auth.uid() OR public.current_user_is_admin());

CREATE POLICY "Admins can manage roles"
ON public.user_roles
FOR ALL
TO authenticated
USING (public.current_user_is_admin())
WITH CHECK (public.current_user_is_admin());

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
BEGIN
  IF _code IS NULL OR length(_code) = 0 THEN
    RAISE EXCEPTION 'An access code is required to sign up';
  END IF;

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

  INSERT INTO public.profiles (id, full_name, company, client_domain)
  VALUES (
    NEW.id,
    NEW.raw_user_meta_data->>'full_name',
    NEW.raw_user_meta_data->>'company',
    NEW.raw_user_meta_data->>'client_domain'
  )
  ON CONFLICT (id) DO UPDATE SET
    full_name = EXCLUDED.full_name,
    company = EXCLUDED.company,
    client_domain = EXCLUDED.client_domain;

  INSERT INTO public.user_roles (user_id, role)
  VALUES (NEW.id, _requested_role)
  ON CONFLICT (user_id, role) DO NOTHING;

  UPDATE public.access_codes
  SET used_at = now(), used_by = NEW.id
  WHERE id = _found_id;

  RETURN NEW;
END;
$function$;
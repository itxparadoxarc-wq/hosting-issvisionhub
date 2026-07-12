CREATE OR REPLACE FUNCTION public.activate_account_with_code(_code text, _full_name text DEFAULT NULL)
RETURNS jsonb
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  _normalized_code text := upper(trim(_code));
  _uid uuid := auth.uid();
  _email text;
  _found_id uuid;
  _found_role public.app_role;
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
  IF _uid IS NULL THEN
    RAISE EXCEPTION 'You must be signed in to activate an account';
  END IF;

  IF _normalized_code IS NULL OR length(_normalized_code) = 0 THEN
    RAISE EXCEPTION 'An access code is required';
  END IF;

  SELECT email INTO _email FROM auth.users WHERE id = _uid;
  IF _email IS NULL THEN
    RAISE EXCEPTION 'Signed in user was not found';
  END IF;

  SELECT
    id, role, email, full_name, company, phone, whatsapp, client_domain,
    vercel_project_name, plan_label, monthly_amount_cents, currency, billing_start_date
  INTO
    _found_id, _found_role, _code_email, _code_full_name, _code_company, _code_phone,
    _code_whatsapp, _code_domain, _code_vercel, _code_plan, _code_amount,
    _code_currency, _code_billing_start
  FROM public.access_codes
  WHERE code = _normalized_code
    AND used_at IS NULL
    AND (expires_at IS NULL OR expires_at > now())
  LIMIT 1;

  IF _found_id IS NULL THEN
    RAISE EXCEPTION 'Invalid or expired access code';
  END IF;

  IF _code_email IS NOT NULL AND lower(_code_email) <> lower(_email) THEN
    RAISE EXCEPTION 'This access code is assigned to a different email';
  END IF;

  UPDATE public.access_codes
  SET used_at = now(), used_by = _uid
  WHERE id = _found_id AND used_at IS NULL;

  INSERT INTO public.profiles (
    id, email, full_name, company, phone, whatsapp, client_domain,
    vercel_project_name, plan_label, monthly_amount_cents, currency,
    billing_start_date, next_billing_date, billing_status, is_active
  )
  VALUES (
    _uid,
    _email,
    COALESCE(NULLIF(_code_full_name, ''), NULLIF(_full_name, '')),
    _code_company,
    _code_phone,
    _code_whatsapp,
    _code_domain,
    _code_vercel,
    _code_plan,
    _code_amount,
    COALESCE(_code_currency, 'PKR'),
    _code_billing_start,
    _code_billing_start,
    CASE WHEN _code_plan IS NOT NULL OR _code_amount IS NOT NULL THEN 'active' ELSE NULL END,
    true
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
    billing_status = EXCLUDED.billing_status,
    is_active = true;

  DELETE FROM public.user_roles WHERE user_id = _uid;
  INSERT INTO public.user_roles (user_id, role)
  VALUES (_uid, _found_role)
  ON CONFLICT (user_id, role) DO NOTHING;

  RETURN jsonb_build_object('ok', true, 'role', _found_role, 'email', _email);
END;
$$;

REVOKE ALL ON FUNCTION public.activate_account_with_code(text, text) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.activate_account_with_code(text, text) TO authenticated;
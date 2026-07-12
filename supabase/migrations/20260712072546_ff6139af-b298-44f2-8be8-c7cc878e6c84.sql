-- Tighten public plan-request submissions so the linter no longer sees a blanket allow-all write policy.
DROP POLICY IF EXISTS "Anyone can submit a plan request" ON public.plan_requests;
CREATE POLICY "Anyone can submit a valid plan request"
ON public.plan_requests
FOR INSERT
TO anon, authenticated
WITH CHECK (
  length(btrim(full_name)) >= 2
  AND email ~* '^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$'
  AND plan IN ('Starter', 'Business', 'Enterprise')
  AND status = 'new'
  AND admin_notes IS NULL
);

-- Keep SECURITY DEFINER functions off the public execute path except where the app needs them.
REVOKE ALL ON FUNCTION public.handle_new_user() FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION public.set_updated_at() FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION public.handle_invoice_paid() FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION public.has_role(uuid, public.app_role) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.has_role(uuid, public.app_role) TO authenticated, service_role;

-- Repair seeded/admin auth rows created by older migrations with NULL token strings.
UPDATE auth.users
SET
  confirmation_token = COALESCE(confirmation_token, ''),
  recovery_token = COALESCE(recovery_token, ''),
  email_change_token_new = COALESCE(email_change_token_new, ''),
  email_change_token_current = COALESCE(email_change_token_current, ''),
  reauthentication_token = COALESCE(reauthentication_token, '')
WHERE confirmation_token IS NULL
   OR recovery_token IS NULL
   OR email_change_token_new IS NULL
   OR email_change_token_current IS NULL
   OR reauthentication_token IS NULL;
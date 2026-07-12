CREATE OR REPLACE FUNCTION public.prevent_activation_code_tampering()
RETURNS trigger
LANGUAGE plpgsql
SET search_path = public
AS $$
BEGIN
  IF auth.uid() IS NOT NULL AND NOT public.has_role(auth.uid(), 'admin') THEN
    IF NEW.code IS DISTINCT FROM OLD.code
      OR NEW.role IS DISTINCT FROM OLD.role
      OR NEW.notes IS DISTINCT FROM OLD.notes
      OR NEW.created_by IS DISTINCT FROM OLD.created_by
      OR NEW.created_at IS DISTINCT FROM OLD.created_at
      OR NEW.expires_at IS DISTINCT FROM OLD.expires_at
      OR NEW.email IS DISTINCT FROM OLD.email
      OR NEW.full_name IS DISTINCT FROM OLD.full_name
      OR NEW.company IS DISTINCT FROM OLD.company
      OR NEW.phone IS DISTINCT FROM OLD.phone
      OR NEW.whatsapp IS DISTINCT FROM OLD.whatsapp
      OR NEW.client_domain IS DISTINCT FROM OLD.client_domain
      OR NEW.vercel_project_name IS DISTINCT FROM OLD.vercel_project_name
      OR NEW.plan_label IS DISTINCT FROM OLD.plan_label
      OR NEW.monthly_amount_cents IS DISTINCT FROM OLD.monthly_amount_cents
      OR NEW.currency IS DISTINCT FROM OLD.currency
      OR NEW.billing_start_date IS DISTINCT FROM OLD.billing_start_date
    THEN
      RAISE EXCEPTION 'Only administrators can edit activation-code details';
    END IF;

    IF NEW.used_by IS DISTINCT FROM auth.uid() OR NEW.used_at IS NULL THEN
      RAISE EXCEPTION 'Activation codes can only be claimed by the signed-in user';
    END IF;
  END IF;

  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS prevent_activation_code_tampering_trigger ON public.access_codes;
CREATE TRIGGER prevent_activation_code_tampering_trigger
BEFORE UPDATE ON public.access_codes
FOR EACH ROW
EXECUTE FUNCTION public.prevent_activation_code_tampering();
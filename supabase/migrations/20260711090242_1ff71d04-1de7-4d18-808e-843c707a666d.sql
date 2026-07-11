
CREATE TABLE IF NOT EXISTS public.payment_methods (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  label TEXT NOT NULL,
  method_type TEXT NOT NULL,
  details TEXT NOT NULL,
  instructions TEXT,
  is_active BOOLEAN NOT NULL DEFAULT true,
  sort_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

GRANT SELECT, INSERT, UPDATE, DELETE ON public.payment_methods TO authenticated;
GRANT ALL ON public.payment_methods TO service_role;

ALTER TABLE public.payment_methods ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone signed-in can read active payment methods"
ON public.payment_methods FOR SELECT TO authenticated
USING (is_active = true OR public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Only admins manage payment methods"
ON public.payment_methods FOR ALL TO authenticated
USING (public.has_role(auth.uid(), 'admin'))
WITH CHECK (public.has_role(auth.uid(), 'admin'));

CREATE TRIGGER payment_methods_set_updated_at
BEFORE UPDATE ON public.payment_methods
FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

ALTER TABLE public.invoices
  ADD COLUMN IF NOT EXISTS payment_reference TEXT,
  ADD COLUMN IF NOT EXISTS payment_note TEXT,
  ADD COLUMN IF NOT EXISTS payment_method TEXT,
  ADD COLUMN IF NOT EXISTS submitted_at TIMESTAMPTZ,
  ADD COLUMN IF NOT EXISTS plan_slug TEXT,
  ADD COLUMN IF NOT EXISTS period_start DATE,
  ADD COLUMN IF NOT EXISTS period_end DATE;

CREATE OR REPLACE FUNCTION public.handle_invoice_paid()
RETURNS trigger LANGUAGE plpgsql SET search_path = public AS $$
BEGIN
  IF NEW.status = 'paid' AND (OLD.status IS DISTINCT FROM 'paid') AND NEW.paid_at IS NULL THEN
    NEW.paid_at := now();
  END IF;
  RETURN NEW;
END $$;

DROP TRIGGER IF EXISTS invoices_handle_paid ON public.invoices;
CREATE TRIGGER invoices_handle_paid
BEFORE UPDATE ON public.invoices
FOR EACH ROW EXECUTE FUNCTION public.handle_invoice_paid();

INSERT INTO public.payment_methods (label, method_type, details, instructions, sort_order) VALUES
  ('Bank Transfer (Pakistan)', 'bank', 'Bank: [Your bank name]
Account Title: [Your name / company]
Account #: [Your account number]
IBAN: [Your IBAN]', 'Send the invoice number in the transfer reference so we can match your payment quickly.', 10),
  ('JazzCash', 'jazzcash', 'Account Title: [Your name]
Mobile Account: [03XX-XXXXXXX]', 'Send the invoice number in the reference field.', 20),
  ('Easypaisa', 'easypaisa', 'Account Title: [Your name]
Mobile Account: [03XX-XXXXXXX]', 'Send the invoice number in the reference field.', 30),
  ('Wise (International)', 'wise', 'Email: [your Wise email]
Currencies accepted: USD, EUR, GBP', 'Send the invoice number in the reference field.', 40)
ON CONFLICT DO NOTHING;

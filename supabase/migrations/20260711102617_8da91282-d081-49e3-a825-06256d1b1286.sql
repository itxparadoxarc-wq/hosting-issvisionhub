
-- 1. Harden signup trigger: always insert 'client', ignore client-supplied role
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path TO 'public'
AS $function$
BEGIN
  INSERT INTO public.profiles (id, full_name, company, client_domain)
  VALUES (
    NEW.id,
    NEW.raw_user_meta_data->>'full_name',
    NEW.raw_user_meta_data->>'company',
    NEW.raw_user_meta_data->>'client_domain'
  );
  -- Always assign the least-privileged role at signup. Admin elevation
  -- happens only via the admin-gated setUserRole server function.
  INSERT INTO public.user_roles (user_id, role) VALUES (NEW.id, 'client');
  RETURN NEW;
END;
$function$;

-- 2. Tighten domains RLS to require project ownership
DROP POLICY IF EXISTS "Own domains" ON public.domains;
CREATE POLICY "Own domains select" ON public.domains
  FOR SELECT
  USING (user_id = auth.uid() OR public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Own domains write" ON public.domains
  FOR ALL
  USING (
    (user_id = auth.uid() OR public.has_role(auth.uid(), 'admin'))
    AND EXISTS (
      SELECT 1 FROM public.projects p
      WHERE p.id = domains.project_id
        AND (p.user_id = auth.uid() OR public.has_role(auth.uid(), 'admin'))
    )
  )
  WITH CHECK (
    (user_id = auth.uid() OR public.has_role(auth.uid(), 'admin'))
    AND EXISTS (
      SELECT 1 FROM public.projects p
      WHERE p.id = domains.project_id
        AND (p.user_id = auth.uid() OR public.has_role(auth.uid(), 'admin'))
    )
  );

-- 3. Same for deployments
DROP POLICY IF EXISTS "Own deployments" ON public.deployments;
CREATE POLICY "Own deployments select" ON public.deployments
  FOR SELECT
  USING (user_id = auth.uid() OR public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Own deployments write" ON public.deployments
  FOR ALL
  USING (
    (user_id = auth.uid() OR public.has_role(auth.uid(), 'admin'))
    AND EXISTS (
      SELECT 1 FROM public.projects p
      WHERE p.id = deployments.project_id
        AND (p.user_id = auth.uid() OR public.has_role(auth.uid(), 'admin'))
    )
  )
  WITH CHECK (
    (user_id = auth.uid() OR public.has_role(auth.uid(), 'admin'))
    AND EXISTS (
      SELECT 1 FROM public.projects p
      WHERE p.id = deployments.project_id
        AND (p.user_id = auth.uid() OR public.has_role(auth.uid(), 'admin'))
    )
  );

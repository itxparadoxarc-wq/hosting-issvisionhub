DROP POLICY IF EXISTS "Users can insert own activation profile" ON public.profiles;
DROP POLICY IF EXISTS "Users can insert own activation role" ON public.user_roles;

CREATE POLICY "Users can insert own activation profile"
ON public.profiles
FOR INSERT
TO authenticated
WITH CHECK (
  id = auth.uid()
  AND lower(email) = lower((auth.jwt() ->> 'email'))
  AND EXISTS (
    SELECT 1 FROM public.access_codes ac
    WHERE ac.used_by = auth.uid()
      AND ac.used_at IS NOT NULL
  )
);

CREATE POLICY "Users can insert own activation role"
ON public.user_roles
FOR INSERT
TO authenticated
WITH CHECK (
  user_id = auth.uid()
  AND EXISTS (
    SELECT 1 FROM public.access_codes ac
    WHERE ac.used_by = auth.uid()
      AND ac.used_at IS NOT NULL
      AND ac.role = user_roles.role
  )
);
DROP FUNCTION IF EXISTS public.activate_account_with_code(text, text);

CREATE POLICY "Users can view their own unused activation code"
ON public.access_codes
FOR SELECT
TO authenticated
USING (
  used_at IS NULL
  AND (expires_at IS NULL OR expires_at > now())
  AND email IS NOT NULL
  AND lower(email) = lower((auth.jwt() ->> 'email'))
);

CREATE POLICY "Users can claim their own activation code"
ON public.access_codes
FOR UPDATE
TO authenticated
USING (
  used_at IS NULL
  AND (expires_at IS NULL OR expires_at > now())
  AND email IS NOT NULL
  AND lower(email) = lower((auth.jwt() ->> 'email'))
)
WITH CHECK (
  used_by = auth.uid()
  AND used_at IS NOT NULL
  AND email IS NOT NULL
  AND lower(email) = lower((auth.jwt() ->> 'email'))
);

CREATE POLICY "Users can insert own activation profile"
ON public.profiles
FOR INSERT
TO authenticated
WITH CHECK (id = auth.uid() AND lower(email) = lower((auth.jwt() ->> 'email')));

CREATE POLICY "Users can insert own activation role"
ON public.user_roles
FOR INSERT
TO authenticated
WITH CHECK (user_id = auth.uid());
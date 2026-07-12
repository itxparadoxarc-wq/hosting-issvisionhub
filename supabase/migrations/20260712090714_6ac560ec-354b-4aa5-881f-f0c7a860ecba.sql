DROP POLICY IF EXISTS "No direct password reset token access" ON public.password_reset_tokens;
CREATE POLICY "No direct password reset token access"
ON public.password_reset_tokens
FOR ALL
TO authenticated
USING (false)
WITH CHECK (false);
CREATE POLICY "Users can view their own claimed activation code"
ON public.access_codes
FOR SELECT
TO authenticated
USING (used_by = auth.uid() AND used_at IS NOT NULL);
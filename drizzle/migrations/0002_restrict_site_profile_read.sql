DROP POLICY "Anyone can view site details" ON public.site_profile;
REVOKE SELECT ON public.site_profile FROM anon;
CREATE POLICY "Owner can read site details" ON public.site_profile
  FOR SELECT TO authenticated
  USING ((SELECT public.has_role((SELECT auth.uid()), 'admin'::public.app_role)));
GRANT ALL ON public.site_profile TO service_role;
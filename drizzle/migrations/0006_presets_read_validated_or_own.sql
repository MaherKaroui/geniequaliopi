DROP POLICY IF EXISTS presets_read_authenticated ON public.formation_presets;

CREATE POLICY presets_read_validated_or_own ON public.formation_presets
  FOR SELECT
  TO authenticated
  USING (statut = 'valide' OR created_by = (select auth.uid()));
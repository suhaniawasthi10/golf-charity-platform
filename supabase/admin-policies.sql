-- =============================================
-- ADMIN RLS POLICIES
-- Run this in Supabase SQL Editor
--
-- These policies let admin users (role = 'admin')
-- manage all data from the browser client.
-- Without these, admin actions from client components
-- would be blocked by RLS.
-- =============================================

-- Helper function to check if current user is admin
CREATE OR REPLACE FUNCTION public.is_admin()
RETURNS BOOLEAN AS $$
BEGIN
  RETURN EXISTS (
    SELECT 1 FROM public.profiles
    WHERE id = auth.uid() AND role = 'admin'
  );
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- PROFILES: Admins can view and edit all profiles
CREATE POLICY "Admins can view all profiles"
  ON public.profiles FOR SELECT
  USING (public.is_admin());

CREATE POLICY "Admins can update all profiles"
  ON public.profiles FOR UPDATE
  USING (public.is_admin());

-- SUBSCRIPTIONS: Admins can view all subscriptions
CREATE POLICY "Admins can view all subscriptions"
  ON public.subscriptions FOR SELECT
  USING (public.is_admin());

CREATE POLICY "Admins can update all subscriptions"
  ON public.subscriptions FOR UPDATE
  USING (public.is_admin());

CREATE POLICY "Admins can insert subscriptions"
  ON public.subscriptions FOR INSERT
  WITH CHECK (public.is_admin());

-- SCORES: Admins can view and edit all scores
CREATE POLICY "Admins can view all scores"
  ON public.scores FOR SELECT
  USING (public.is_admin());

CREATE POLICY "Admins can update all scores"
  ON public.scores FOR UPDATE
  USING (public.is_admin());

CREATE POLICY "Admins can delete all scores"
  ON public.scores FOR DELETE
  USING (public.is_admin());

-- CHARITIES: Admins can manage charities
CREATE POLICY "Admins can insert charities"
  ON public.charities FOR INSERT
  WITH CHECK (public.is_admin());

CREATE POLICY "Admins can update charities"
  ON public.charities FOR UPDATE
  USING (public.is_admin());

CREATE POLICY "Admins can delete charities"
  ON public.charities FOR DELETE
  USING (public.is_admin());

-- CHARITY EVENTS: Admins can manage events
CREATE POLICY "Admins can insert charity events"
  ON public.charity_events FOR INSERT
  WITH CHECK (public.is_admin());

CREATE POLICY "Admins can update charity events"
  ON public.charity_events FOR UPDATE
  USING (public.is_admin());

CREATE POLICY "Admins can delete charity events"
  ON public.charity_events FOR DELETE
  USING (public.is_admin());

-- DRAWS: Admins can manage all draws (not just published)
CREATE POLICY "Admins can view all draws"
  ON public.draws FOR SELECT
  USING (public.is_admin());

CREATE POLICY "Admins can insert draws"
  ON public.draws FOR INSERT
  WITH CHECK (public.is_admin());

CREATE POLICY "Admins can update draws"
  ON public.draws FOR UPDATE
  USING (public.is_admin());

CREATE POLICY "Admins can delete draws"
  ON public.draws FOR DELETE
  USING (public.is_admin());

-- WINNERS: Admins can manage all winners
CREATE POLICY "Admins can view all winners"
  ON public.winners FOR SELECT
  USING (public.is_admin());

CREATE POLICY "Admins can update all winners"
  ON public.winners FOR UPDATE
  USING (public.is_admin());

CREATE POLICY "Admins can insert winners"
  ON public.winners FOR INSERT
  WITH CHECK (public.is_admin());

-- DONATIONS: Admins can view all donations
CREATE POLICY "Admins can view all donations"
  ON public.donations FOR SELECT
  USING (public.is_admin());

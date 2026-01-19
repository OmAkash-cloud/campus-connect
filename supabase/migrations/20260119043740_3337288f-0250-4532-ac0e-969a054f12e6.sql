-- Fix the overly permissive notification insert policy
DROP POLICY IF EXISTS "System can create notifications" ON public.notifications;

-- Replace with a more restrictive policy - only authenticated users or staff can create notifications
CREATE POLICY "Authenticated users can receive notifications"
  ON public.notifications FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Staff can create notifications for users"
  ON public.notifications FOR INSERT
  WITH CHECK (public.is_staff(auth.uid()));
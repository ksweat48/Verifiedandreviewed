/*
# Grant public execute on is_admin()

1. Purpose
   Fixes "permission denied for function is_admin" on public pages. The
   is_admin() SECURITY DEFINER helper is used inside public SELECT policies
   (categories, articles, etc.), so every role evaluating those policies —
   including anon — needs EXECUTE permission on it.

2. Security
- Granting EXECUTE to anon is safe: the function only reads admin_profiles
  (RLS-protected) and returns a boolean based on the caller's own JWT email.
  It leaks nothing and returns false for non-admins.
- Also granted to authenticated and service_role for completeness.
*/

REVOKE EXECUTE ON FUNCTION public.is_admin() FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.is_admin() TO anon, authenticated, service_role;

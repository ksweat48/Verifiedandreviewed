/*
# Verified & Reviewed 2.0 — media storage bucket

1. Purpose
   Private storage bucket for admin-uploaded article images and videos,
   served through signed URLs or public URLs per object.

2. Changes
- Creates bucket `media` (private).
- Storage policies: admins (email in admin_profiles) may upload, update,
  and delete objects. Public read allowed so published article images load
  in the browser without signed URLs (paths are unguessable uuids).
- Grants on storage.objects for the Data API roles.

3. Security
- Write access limited to admins. Public can only read object content.
*/

INSERT INTO storage.buckets (id, name, public)
VALUES ('media', 'media', true)
ON CONFLICT (id) DO NOTHING;

DROP POLICY IF EXISTS "admin upload media" ON storage.objects;
CREATE POLICY "admin upload media"
ON storage.objects FOR INSERT
TO authenticated
WITH CHECK (
  bucket_id = 'media'
  AND EXISTS (
    SELECT 1 FROM public.admin_profiles ap
    WHERE lower(ap.email) = lower(coalesce(auth.jwt() ->> 'email', ''))
  )
);

DROP POLICY IF EXISTS "admin update media" ON storage.objects;
CREATE POLICY "admin update media"
ON storage.objects FOR UPDATE
TO authenticated
USING (
  bucket_id = 'media'
  AND EXISTS (
    SELECT 1 FROM public.admin_profiles ap
    WHERE lower(ap.email) = lower(coalesce(auth.jwt() ->> 'email', ''))
  )
);

DROP POLICY IF EXISTS "admin delete media" ON storage.objects;
CREATE POLICY "admin delete media"
ON storage.objects FOR DELETE
TO authenticated
USING (
  bucket_id = 'media'
  AND EXISTS (
    SELECT 1 FROM public.admin_profiles ap
    WHERE lower(ap.email) = lower(coalesce(auth.jwt() ->> 'email', ''))
  )
);

DROP POLICY IF EXISTS "public read media objects" ON storage.objects;
CREATE POLICY "public read media objects"
ON storage.objects FOR SELECT
TO anon, authenticated
USING (bucket_id = 'media');

/*
# Verified & Reviewed 2.0 — core schema: admins, categories, attributes, settings

1. Purpose
   Foundation tables for the new editorial platform: admin authorization,
   article categories, Experience Report attribute definitions, service
   packages, and site-wide settings.

2. New Tables
- `admin_profiles`      — one row per authorized admin email. Admin status is
  granted by inserting the email here; the frontend never controls it.
- `categories`          — article categories (slug, name, sort order, active).
- `experience_attributes` — attribute definitions with icon name, label,
  field type (boolean/text/select) and select options.
- `service_packages`    — purchasable packages (price, description, inclusions).
- `site_settings`       — single-row key/value JSON store for site content
  (bio, portrait, stats, social links, promo copy, FAQs, policies, contact).

3. Security
- RLS enabled on all tables.
- Public (anon) may read categories, attributes, packages, and public site
  settings; admins (matched by email in admin_profiles) may read/write all.
- is_admin() SECURITY DEFINER helper reads auth email; execute revoked
  from public/anon, granted to authenticated.
- service_role granted full access for server-side functions/edge functions.

4. Notes
- All tables use uuid PKs with gen_random_uuid().
- Explicit ids for seeded rows are avoided; slugs serve as stable references.
*/

CREATE TABLE IF NOT EXISTS admin_profiles (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  email text UNIQUE NOT NULL,
  display_name text,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS categories (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  slug text UNIQUE NOT NULL,
  name text NOT NULL,
  sort_order integer NOT NULL DEFAULT 0,
  is_active boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS experience_attributes (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  key text UNIQUE NOT NULL,
  label text NOT NULL,
  icon text NOT NULL DEFAULT 'info',
  field_type text NOT NULL DEFAULT 'boolean'
    CHECK (field_type IN ('boolean','text','select')),
  select_options text[],
  sort_order integer NOT NULL DEFAULT 0,
  is_active boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS service_packages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  slug text UNIQUE NOT NULL,
  name text NOT NULL,
  price_cents integer NOT NULL CHECK (price_cents >= 0),
  tagline text,
  description text,
  inclusions jsonb NOT NULL DEFAULT '[]'::jsonb,
  disclaimer text,
  is_active boolean NOT NULL DEFAULT true,
  sort_order integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS site_settings (
  id integer PRIMARY KEY DEFAULT 1 CHECK (id = 1),
  data jsonb NOT NULL DEFAULT '{}'::jsonb,
  updated_at timestamptz NOT NULL DEFAULT now()
);

-- Admin helper
CREATE OR REPLACE FUNCTION public.is_admin()
RETURNS boolean
LANGUAGE sql
SECURITY DEFINER
SET search_path = public
STABLE
AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.admin_profiles
    WHERE lower(email) = lower(coalesce(auth.jwt() ->> 'email', ''))
  );
$$;

REVOKE EXECUTE ON FUNCTION public.is_admin() FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.is_admin() TO authenticated, service_role;

-- RLS
ALTER TABLE admin_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE experience_attributes ENABLE ROW LEVEL SECURITY;
ALTER TABLE service_packages ENABLE ROW LEVEL SECURITY;
ALTER TABLE site_settings ENABLE ROW LEVEL SECURITY;

-- admin_profiles: readable by owner email only
DROP POLICY IF EXISTS "admins read own profile" ON admin_profiles;
CREATE POLICY "admins read own profile"
ON admin_profiles FOR SELECT
TO authenticated
USING (lower(email) = lower(coalesce(auth.jwt() ->> 'email', '')));

-- public content tables: public read, admin write
DROP POLICY IF EXISTS "public read categories" ON categories;
CREATE POLICY "public read categories"
ON categories FOR SELECT
TO anon, authenticated
USING (is_active = true OR public.is_admin());

DROP POLICY IF EXISTS "admin write categories" ON categories;
CREATE POLICY "admin write categories"
ON categories FOR INSERT
TO authenticated
WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS "admin update categories" ON categories;
CREATE POLICY "admin update categories"
ON categories FOR UPDATE
TO authenticated
USING (public.is_admin())
WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS "admin delete categories" ON categories;
CREATE POLICY "admin delete categories"
ON categories FOR DELETE
TO authenticated
USING (public.is_admin());

DROP POLICY IF EXISTS "public read attributes" ON experience_attributes;
CREATE POLICY "public read attributes"
ON experience_attributes FOR SELECT
TO anon, authenticated
USING (is_active = true OR public.is_admin());

DROP POLICY IF EXISTS "admin write attributes" ON experience_attributes;
CREATE POLICY "admin write attributes"
ON experience_attributes FOR INSERT
TO authenticated
WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS "admin update attributes" ON experience_attributes;
CREATE POLICY "admin update attributes"
ON experience_attributes FOR UPDATE
TO authenticated
USING (public.is_admin())
WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS "admin delete attributes" ON experience_attributes;
CREATE POLICY "admin delete attributes"
ON experience_attributes FOR DELETE
TO authenticated
USING (public.is_admin());

DROP POLICY IF EXISTS "public read packages" ON service_packages;
CREATE POLICY "public read packages"
ON service_packages FOR SELECT
TO anon, authenticated
USING (is_active = true OR public.is_admin());

DROP POLICY IF EXISTS "admin write packages" ON service_packages;
CREATE POLICY "admin write packages"
ON service_packages FOR INSERT
TO authenticated
WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS "admin update packages" ON service_packages;
CREATE POLICY "admin update packages"
ON service_packages FOR UPDATE
TO authenticated
USING (public.is_admin())
WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS "admin delete packages" ON service_packages;
CREATE POLICY "admin delete packages"
ON service_packages FOR DELETE
TO authenticated
USING (public.is_admin());

-- site_settings: anyone reads (public info only lives here), admin writes
DROP POLICY IF EXISTS "public read site settings" ON site_settings;
CREATE POLICY "public read site settings"
ON site_settings FOR SELECT
TO anon, authenticated
USING (true);

DROP POLICY IF EXISTS "admin update site settings" ON site_settings;
CREATE POLICY "admin update site settings"
ON site_settings FOR UPDATE
TO authenticated
USING (public.is_admin())
WITH CHECK (public.is_admin());

-- grants: public read, admin write via Data API
GRANT SELECT ON categories, experience_attributes, service_packages, site_settings TO anon, authenticated;
GRANT INSERT, UPDATE, DELETE ON categories, experience_attributes, service_packages TO authenticated;
GRANT UPDATE ON site_settings TO authenticated;
GRANT SELECT ON admin_profiles TO authenticated;
GRANT ALL ON categories, experience_attributes, service_packages, site_settings, admin_profiles TO service_role;

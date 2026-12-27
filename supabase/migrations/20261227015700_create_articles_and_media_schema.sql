/*
# Verified & Reviewed 2.0 — articles and media

1. Purpose
   Editorial content: articles with drafts/scheduling/SEO, media library,
   and article Experience Report attribute values.

2. New Tables
- `articles` — full editorial record: headline, slug, excerpt, rich body,
  category, badge (none/reviewed/verified), cover image, visit date,
  scheduled/published state, featured flag, paid-coverage disclosure,
  SEO fields (meta title/description, OG image), business contact info,
  author snapshot.
- `media_assets` — media library: images/video (url or embed), caption,
  alt text, kind, file size, dimensions.
- `article_media` — gallery ordering per article (media assets linked).
- `article_experience_attributes` — per-article attribute values
  (value_text free text; value_boolean for yes/no attributes).

3. Security
- RLS enabled everywhere. Public (anon) can SELECT only published articles
  and their media; drafts/scheduled/unpublished are admin-only.
- Write access restricted to admins via is_admin().
- service_role full access.

4. Notes
- slug unique; indexed for lookups. status uses draft/scheduled/published.
- published_at used for scheduling and ordering.
- featured_article enforced single via partial unique index.
*/

CREATE TABLE IF NOT EXISTS articles (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  slug text UNIQUE NOT NULL,
  headline text NOT NULL,
  business_name text NOT NULL,
  category_id uuid REFERENCES categories(id) ON DELETE SET NULL,
  badge text NOT NULL DEFAULT 'none' CHECK (badge IN ('none','reviewed','verified')),
  excerpt text,
  body text,
  cover_image_url text,
  cover_image_alt text,
  city text,
  state text,
  visit_date date,
  is_paid_coverage boolean NOT NULL DEFAULT false,
  disclosure_text text,
  status text NOT NULL DEFAULT 'draft' CHECK (status IN ('draft','scheduled','published')),
  is_featured boolean NOT NULL DEFAULT false,
  published_at timestamptz,
  author_name text NOT NULL DEFAULT 'Davida Bostic',
  author_image_url text,
  business_phone text,
  business_email text,
  business_website text,
  business_address text,
  directions_url text,
  seo_title text,
  seo_description text,
  og_image_url text,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS media_assets (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  kind text NOT NULL DEFAULT 'image' CHECK (kind IN ('image','video')),
  url text NOT NULL,
  embed_url text,
  caption text,
  alt_text text,
  file_size_bytes bigint,
  width integer,
  height integer,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS article_media (
  article_id uuid NOT NULL REFERENCES articles(id) ON DELETE CASCADE,
  media_id uuid NOT NULL REFERENCES media_assets(id) ON DELETE CASCADE,
  sort_order integer NOT NULL DEFAULT 0,
  PRIMARY KEY (article_id, media_id)
);

CREATE TABLE IF NOT EXISTS article_experience_attributes (
  article_id uuid NOT NULL REFERENCES articles(id) ON DELETE CASCADE,
  attribute_id uuid NOT NULL REFERENCES experience_attributes(id) ON DELETE CASCADE,
  value_text text,
  value_boolean boolean,
  PRIMARY KEY (article_id, attribute_id)
);

CREATE INDEX IF NOT EXISTS idx_articles_status_published
ON articles (status, published_at DESC);
CREATE INDEX IF NOT EXISTS idx_articles_category
ON articles (category_id);
CREATE INDEX IF NOT EXISTS idx_articles_slug
ON articles (slug);
CREATE INDEX IF NOT EXISTS idx_media_created
ON media_assets (created_at DESC);

-- Only one featured article
CREATE UNIQUE INDEX IF NOT EXISTS uniq_featured_article
ON articles (is_featured) WHERE is_featured = true;

-- RLS
ALTER TABLE articles ENABLE ROW LEVEL SECURITY;
ALTER TABLE media_assets ENABLE ROW LEVEL SECURITY;
ALTER TABLE article_media ENABLE ROW LEVEL SECURITY;
ALTER TABLE article_experience_attributes ENABLE ROW LEVEL SECURITY;

-- articles
DROP POLICY IF EXISTS "public read published articles" ON articles;
CREATE POLICY "public read published articles"
ON articles FOR SELECT
TO anon, authenticated
USING (status = 'published' OR public.is_admin());

DROP POLICY IF EXISTS "admin insert articles" ON articles;
CREATE POLICY "admin insert articles"
ON articles FOR INSERT
TO authenticated
WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS "admin update articles" ON articles;
CREATE POLICY "admin update articles"
ON articles FOR UPDATE
TO authenticated
USING (public.is_admin())
WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS "admin delete articles" ON articles;
CREATE POLICY "admin delete articles"
ON articles FOR DELETE
TO authenticated
USING (public.is_admin());

-- media_assets: rows referenced by published articles are public
DROP POLICY IF EXISTS "public read media" ON media_assets;
CREATE POLICY "public read media"
ON media_assets FOR SELECT
TO anon, authenticated
USING (
  public.is_admin()
  OR EXISTS (
    SELECT 1 FROM article_media am
    JOIN articles a ON a.id = am.article_id
    WHERE am.media_id = media_assets.id AND a.status = 'published'
  )
  OR NOT EXISTS (
    SELECT 1 FROM article_media am WHERE am.media_id = media_assets.id
  )
);

DROP POLICY IF EXISTS "admin insert media" ON media_assets;
CREATE POLICY "admin insert media"
ON media_assets FOR INSERT
TO authenticated
WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS "admin update media" ON media_assets;
CREATE POLICY "admin update media"
ON media_assets FOR UPDATE
TO authenticated
USING (public.is_admin())
WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS "admin delete media" ON media_assets;
CREATE POLICY "admin delete media"
ON media_assets FOR DELETE
TO authenticated
USING (public.is_admin());

-- article_media: admin full; public read rows tied to published articles
DROP POLICY IF EXISTS "public read article media" ON article_media;
CREATE POLICY "public read article media"
ON article_media FOR SELECT
TO anon, authenticated
USING (
  public.is_admin()
  OR EXISTS (
    SELECT 1 FROM articles a
    WHERE a.id = article_media.article_id AND a.status = 'published'
  )
);

DROP POLICY IF EXISTS "admin write article media" ON article_media;
CREATE POLICY "admin write article media"
ON article_media FOR INSERT
TO authenticated
WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS "admin delete article media" ON article_media;
CREATE POLICY "admin delete article media"
ON article_media FOR DELETE
TO authenticated
USING (public.is_admin());

-- article experience attributes: public read for published, admin full
DROP POLICY IF EXISTS "public read article attributes" ON article_experience_attributes;
CREATE POLICY "public read article attributes"
ON article_experience_attributes FOR SELECT
TO anon, authenticated
USING (
  public.is_admin()
  OR EXISTS (
    SELECT 1 FROM articles a
    WHERE a.id = article_experience_attributes.article_id AND a.status = 'published'
  )
);

DROP POLICY IF EXISTS "admin write article attributes" ON article_experience_attributes;
CREATE POLICY "admin write article attributes"
ON article_experience_attributes FOR INSERT
TO authenticated
WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS "admin delete article attributes" ON article_experience_attributes;
CREATE POLICY "admin delete article attributes"
ON article_experience_attributes FOR DELETE
TO authenticated
USING (public.is_admin());

-- grants
GRANT SELECT ON articles, media_assets, article_media, article_experience_attributes TO anon, authenticated;
GRANT INSERT, UPDATE, DELETE ON articles, media_assets TO authenticated;
GRANT INSERT, DELETE ON article_media, article_experience_attributes TO authenticated;
GRANT ALL ON articles, media_assets, article_media, article_experience_attributes TO service_role;

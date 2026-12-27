/*
# Add editorial verdicts and weighted assessments

1. Purpose
   Extend published articles with optional editorial verdict data so Davida can record a genuine Worth the Trip decision and, when complete, a weighted firsthand assessment.

2. Modified table
- `articles.worth_verdict` — controlled verdict state: none, worth_it, or not_worth_it.
- `articles.worth_verdict_text` — Davida's short explanation of the verdict.
- `articles.worth_the_trip_stamp` — whether the approved mark may appear; the public interface still requires a positive verdict before displaying it.
- `articles.evaluation_cleanliness` — 1.00–5.00 assessment, weighted 25%.
- `articles.evaluation_customer_service` — 1.00–5.00 assessment, weighted 20%.
- `articles.evaluation_health_options` — 1.00–5.00 assessment, weighted 20%.
- `articles.evaluation_ambiance` — 1.00–5.00 assessment, weighted 15%.
- `articles.evaluation_bonus` — 1.00–5.00 assessment, weighted 10%.
- `articles.evaluation_safety_accessibility` — 1.00–5.00 assessment, weighted 10%.

3. Security
- Existing article RLS remains in place: public readers can only read fields on published articles, while authenticated admins control article writes through the existing `is_admin()` policies.
- No public write access is added. No user-owned data or existing article content is removed.

4. Important notes
- All new fields are optional so existing articles remain valid and do not receive an invented verdict or rating.
- The application only displays a weighted overall rating after all six assessment fields are present.
- The application only displays the Worth the Trip mark when the verdict is explicitly positive and the mark is enabled.
*/

ALTER TABLE articles
  ADD COLUMN IF NOT EXISTS worth_verdict text NOT NULL DEFAULT 'none',
  ADD COLUMN IF NOT EXISTS worth_verdict_text text,
  ADD COLUMN IF NOT EXISTS worth_the_trip_stamp boolean NOT NULL DEFAULT false,
  ADD COLUMN IF NOT EXISTS evaluation_cleanliness numeric(3,2),
  ADD COLUMN IF NOT EXISTS evaluation_customer_service numeric(3,2),
  ADD COLUMN IF NOT EXISTS evaluation_health_options numeric(3,2),
  ADD COLUMN IF NOT EXISTS evaluation_ambiance numeric(3,2),
  ADD COLUMN IF NOT EXISTS evaluation_bonus numeric(3,2),
  ADD COLUMN IF NOT EXISTS evaluation_safety_accessibility numeric(3,2);

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_constraint WHERE conname = 'articles_worth_verdict_check'
  ) THEN
    ALTER TABLE articles
      ADD CONSTRAINT articles_worth_verdict_check
      CHECK (worth_verdict IN ('none', 'worth_it', 'not_worth_it'));
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM pg_constraint WHERE conname = 'articles_evaluation_scores_check'
  ) THEN
    ALTER TABLE articles
      ADD CONSTRAINT articles_evaluation_scores_check
      CHECK (
        (evaluation_cleanliness IS NULL OR evaluation_cleanliness BETWEEN 1 AND 5)
        AND (evaluation_customer_service IS NULL OR evaluation_customer_service BETWEEN 1 AND 5)
        AND (evaluation_health_options IS NULL OR evaluation_health_options BETWEEN 1 AND 5)
        AND (evaluation_ambiance IS NULL OR evaluation_ambiance BETWEEN 1 AND 5)
        AND (evaluation_bonus IS NULL OR evaluation_bonus BETWEEN 1 AND 5)
        AND (evaluation_safety_accessibility IS NULL OR evaluation_safety_accessibility BETWEEN 1 AND 5)
      );
  END IF;
END $$;
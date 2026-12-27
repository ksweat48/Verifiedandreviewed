/*
# Verified & Reviewed 2.0 — orders, payments, newsletter

1. Purpose
   Business purchase workflow: orders created from the public order form,
   payments recorded from verified Stripe webhooks (server-side only),
   and newsletter subscribers.

2. New Tables
- `orders` — customer-provided business details, selected package,
  workflow status, Stripe references, scheduling and internal notes.
  Customer/payment data is PRIVATE: no anon policy at all.
- `order_payments` — one row per verified payment event (webhook),
  with amount, currency, stripe ids, and idempotency via unique
  stripe_session_id / stripe_payment_intent.
- `newsletter_subscribers` — email signup with unique constraint.

3. Security
- RLS enabled on all tables.
- orders / order_payments: NO public policies — only admins (is_admin())
  and service_role (webhook functions) can read or write.
- newsletter_subscribers: anon can INSERT only (day-one signup),
  admins can read/manage. Email validated by check constraint.
- Order status constrained to the approved workflow values.

4. Notes
- stripe_session_id unique for idempotent payment processing.
- Admin notifications handled in app logic (email via edge function later).
*/

CREATE TABLE IF NOT EXISTS orders (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  status text NOT NULL DEFAULT 'pending_payment'
    CHECK (status IN (
      'pending_payment','payment_received','awaiting_scheduling','scheduled',
      'content_in_progress','ready_for_publication','published','completed',
      'cancelled','refunded'
    )),
  package_id uuid REFERENCES service_packages(id) ON DELETE SET NULL,
  package_slug text,
  business_name text NOT NULL,
  business_category text,
  contact_name text NOT NULL,
  contact_email text NOT NULL,
  contact_phone text,
  business_address text,
  business_website text,
  social_links jsonb NOT NULL DEFAULT '[]'::jsonb,
  business_description text,
  notes text,
  photos_urls jsonb NOT NULL DEFAULT '[]'::jsonb,
  eligibility_confirmed boolean NOT NULL DEFAULT false,
  stripe_session_id text UNIQUE,
  stripe_payment_intent_id text,
  published_article_id uuid REFERENCES articles(id) ON DELETE SET NULL,
  scheduled_visit_date date,
  internal_notes text,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS order_payments (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  order_id uuid NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
  amount_cents integer NOT NULL CHECK (amount_cents >= 0),
  currency text NOT NULL DEFAULT 'usd',
  stripe_session_id text UNIQUE,
  stripe_payment_intent_id text UNIQUE,
  status text NOT NULL DEFAULT 'succeeded',
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS newsletter_subscribers (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  email text UNIQUE NOT NULL CHECK (email ~* '^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$'),
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_orders_status ON orders (status);
CREATE INDEX IF NOT EXISTS idx_orders_created ON orders (created_at DESC);

ALTER TABLE orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE order_payments ENABLE ROW LEVEL SECURITY;
ALTER TABLE newsletter_subscribers ENABLE ROW LEVEL SECURITY;

-- orders: admin-only (no anon policy)
DROP POLICY IF EXISTS "admin read orders" ON orders;
CREATE POLICY "admin read orders"
ON orders FOR SELECT
TO authenticated
USING (public.is_admin());

DROP POLICY IF EXISTS "admin insert orders" ON orders;
CREATE POLICY "admin insert orders"
ON orders FOR INSERT
TO authenticated
WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS "admin update orders" ON orders;
CREATE POLICY "admin update orders"
ON orders FOR UPDATE
TO authenticated
USING (public.is_admin())
WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS "admin delete orders" ON orders;
CREATE POLICY "admin delete orders"
ON orders FOR DELETE
TO authenticated
USING (public.is_admin());

DROP POLICY IF EXISTS "admin read payments" ON order_payments;
CREATE POLICY "admin read payments"
ON order_payments FOR SELECT
TO authenticated
USING (public.is_admin());

DROP POLICY IF EXISTS "admin write payments" ON order_payments;
CREATE POLICY "admin write payments"
ON order_payments FOR INSERT
TO authenticated
WITH CHECK (public.is_admin());

-- newsletter: public can subscribe (insert), admin manages
DROP POLICY IF EXISTS "public subscribe newsletter" ON newsletter_subscribers;
CREATE POLICY "public subscribe newsletter"
ON newsletter_subscribers FOR INSERT
TO anon, authenticated
WITH CHECK (true);

DROP POLICY IF EXISTS "admin read newsletter" ON newsletter_subscribers;
CREATE POLICY "admin read newsletter"
ON newsletter_subscribers FOR SELECT
TO authenticated
USING (public.is_admin());

DROP POLICY IF EXISTS "admin delete newsletter" ON newsletter_subscribers;
CREATE POLICY "admin delete newsletter"
ON newsletter_subscribers FOR DELETE
TO authenticated
USING (public.is_admin());

-- grants: orders/payments never granted to anon; admins + service_role only
GRANT SELECT, INSERT, UPDATE, DELETE ON orders, order_payments TO authenticated;
GRANT ALL ON orders, order_payments TO service_role;
GRANT INSERT ON newsletter_subscribers TO anon, authenticated;
GRANT SELECT, DELETE ON newsletter_subscribers TO authenticated;
GRANT ALL ON newsletter_subscribers TO service_role;

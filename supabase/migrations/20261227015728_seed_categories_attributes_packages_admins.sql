/*
# Verified & Reviewed 2.0 — seed initial data

1. Purpose
   Insert the initial categories, Experience Report attribute definitions,
   the two service packages, both admin emails, and an empty site_settings
   row so the app has sensible defaults from day one.

2. Seeded Data
- categories: the 8 launch categories.
- experience_attributes: restrooms, cleanliness, service speed, customer
  service, parking, accessibility, family/pet friendly, seating, wifi,
  reservations, takeout, atmosphere, price range.
- service_packages: get-reviewed ($199) and get-verified-reviewed ($499).
- admin_profiles: ksweat48@gmail.com, Davidab30@gmail.com.
- site_settings: single row with default public content (social URLs and
  contact left blank for admin to fill in).

3. Security
- No policy changes. Seed rows respect existing RLS (runs as service role).

4. Notes
- Idempotent: uses ON CONFLICT on stable keys (slug/email/key/id=1).
  Nothing references generated ids, so rebuilds stay deterministic.
*/

INSERT INTO categories (slug, name, sort_order) VALUES
  ('food-dining', 'Food & Dining', 1),
  ('coffee-cafes', 'Coffee & Cafés', 2),
  ('beauty-wellness', 'Beauty & Wellness', 3),
  ('shopping', 'Shopping', 4),
  ('entertainment', 'Entertainment', 5),
  ('travel-hospitality', 'Travel & Hospitality', 6),
  ('local-services', 'Local Services', 7),
  ('experiences', 'Experiences', 8)
ON CONFLICT (slug) DO NOTHING;

INSERT INTO experience_attributes (key, label, icon, field_type, select_options, sort_order) VALUES
  ('restrooms', 'Restrooms', 'door-open', 'select', ARRAY['Available','Not Available'], 1),
  ('cleanliness', 'Cleanliness', 'sparkles', 'select', ARRAY['Excellent','Good','Needs Improvement'], 2),
  ('service_speed', 'Service Speed', 'zap', 'select', ARRAY['Fast','Moderate','Slow'], 3),
  ('customer_service', 'Customer Service', 'heart', 'select', ARRAY['Excellent','Good','Needs Improvement'], 4),
  ('parking', 'Parking', 'car', 'select', ARRAY['Free','Paid','Limited'], 5),
  ('accessibility', 'Accessibility', 'accessibility', 'text', NULL, 6),
  ('family_friendly', 'Family Friendly', 'users', 'boolean', NULL, 7),
  ('pet_friendly', 'Pet Friendly', 'paw-print', 'boolean', NULL, 8),
  ('outdoor_seating', 'Outdoor Seating', 'trees', 'boolean', NULL, 9),
  ('indoor_seating', 'Indoor Seating', 'armchair', 'boolean', NULL, 10),
  ('wifi', 'Wi-Fi Available', 'wifi', 'boolean', NULL, 11),
  ('reservations', 'Reservations Available', 'calendar-check', 'boolean', NULL, 12),
  ('takeout', 'Takeout Available', 'shopping-bag', 'boolean', NULL, 13),
  ('atmosphere', 'Atmosphere', 'lamp', 'text', NULL, 14),
  ('price_range', 'Price Range', 'dollar-sign', 'select', ARRAY['$','$$','$$$','$$$$'], 15)
ON CONFLICT (key) DO NOTHING;

INSERT INTO service_packages (slug, name, price_cents, tagline, description, inclusions, disclaimer, sort_order) VALUES
  (
    'get-reviewed',
    'Get Reviewed',
    19900,
    'A professionally written business feature designed to introduce your business to a wider audience.',
    'Davida researches your business and writes a professional editorial feature published on VerifiedandReviewed.com.',
    '["Full professionally written blog article","Business information and direct website link","Pinterest article link share","Instagram promotional post","Facebook promotional post","Official Reviewed badge","Shareable published article"]'::jsonb,
    'This package does not include an in-person visit or a firsthand assessment of your products or services. Payment is for professional content creation, editorial coverage and agreed promotional deliverables. It does not guarantee positive coverage, particular engagement figures or increased sales.',
    1
  ),
  (
    'get-verified-reviewed',
    'Get Verified & Reviewed',
    49900,
    'A complete on-location content creation and editorial review experience.',
    'Davida visits your business in person, captures professional photography and video, experiences your products or services firsthand, and publishes a full editorial review.',
    '["Personal visit to your business","Interior and exterior photography","On-location video recording","Professionally edited short-form video","Firsthand experience of your products or services","Honest, professionally written full-length blog review","Pinterest promotion","Instagram promotion","Facebook promotion","Official Verified & Reviewed badge","Complimentary downloadable promotional media kit","Selected photographs and shareable article link"]'::jsonb,
    'Payment is for professional content creation, editorial coverage and agreed promotional deliverables. It does not guarantee positive coverage, a favorable assessment, particular engagement figures or increased sales. On-site coverage is subject to service-area eligibility and appointment availability.',
    2
  )
ON CONFLICT (slug) DO NOTHING;

INSERT INTO admin_profiles (email, display_name) VALUES
  ('ksweat48@gmail.com', 'Admin'),
  ('davidab30@gmail.com', 'Davida Bostic')
ON CONFLICT (email) DO NOTHING;

INSERT INTO site_settings (id, data) VALUES (
  1,
  '{
    "bio": "",
    "portrait_url": "",
    "stats": [
      {"label": "Google review views", "value": "10 million+"},
      {"label": "Monthly Pinterest engagements", "value": "40,000"},
      {"label": "Local business reviews", "value": "Thousands of"}
    ],
    "stats_disclaimer": "These figures describe Davida''s audience across her own channels and are not a guarantee of reach for individual business features.",
    "social": {
      "instagram": "",
      "facebook": "",
      "pinterest": ""
    },
    "newsletter_enabled": true,
    "promo_headline": "Get Your Business Verified & Reviewed",
    "promo_text": "Let me experience your business, tell your story, and give your business the exposure it deserves.\n\nWhether you''re a new business looking to get noticed or an established business ready to reach a wider audience, Verified & Reviewed provides professional content and social media exposure that helps people discover what makes your business special.",
    "contact_email": "",
    "contact_phone": "",
    "faqs": [],
    "travel_policy": "",
    "service_area_policy": ""
  }'::jsonb
) ON CONFLICT (id) DO NOTHING;

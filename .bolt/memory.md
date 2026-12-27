# Project memory

## Product intent & audience

- "Verified & Reviewed" — full rebuild replacing a legacy app (AI/Vibe search, directory, public reviews, accounts, credits) with an editorial blog + business services platform for founder Davida Bostic.
- Two revenue engines: editorial blog (audience/trust) and paid coverage — $199 "Get Reviewed" (remote) and $499 "Get Verified & Reviewed" (on-site, eligibility confirmed pre-payment).
- Audiences: general readers; business owners buying coverage; authorized admins.
- No public user accounts, AI features, directory, or review submissions — removed by design.
- FAQ content is admin-configurable in settings; no invented policies.

## Brand personality & voice

- Trustworthy, authentic, premium editorial magazine feel; honest assessments with transparent paid-coverage disclosure.
- Warm and founder-led without being promotional; no fake ratings or testimonials.
- Placeholder content only in labeled dev previews, never as published coverage.

## Visual design & UX direction

- Vite + React (JSX), Tailwind CSS, Lucide React icons; React Router; Supabase (Bolt cloud database) for backend.
- Palette: warm whites, charcoal text, coral accents; serif headlines + clean sans body; coral logo retained from legacy brand.
- Homepage: Featured Review, Latest Reviews grid, category filters, business promo, Meet Davida (editable stats), Stay Connected with newsletter signup.
- Article pages: photo galleries, video support, Experience Report icons, two badge types, business contact/directions, sharing, related articles, paid-coverage disclosure.
- Intentional "something good is on the way" empty state before real content exists.
- Fully responsive, accessible, lazy-loaded optimized images, paginated feeds.

## Decisions, constraints & rationale

- **Build status: complete** — typecheck clean, production build passing. Legacy code, dependencies, and serverless functions fully removed.
- Database live: articles, categories, media, Experience Report attributes, packages, orders, payments, newsletter, settings tables with strict access policies; admin authorization locked to ksweat48@gmail.com and Davidab30@gmail.com; public reads limited to published content.
- Site pages done: home, Reviews archive, article pages, About, Get Featured, order form, confirmation, privacy, terms.
- Admin dashboard at /admin: sign-in gate, overview stats, article editor (drafts, scheduling, featured selection, badges, Experience Report, SEO), media library, order manager (full status workflow), settings panel controlling bio, stats, socials, packages copy, FAQs, categories, attributes.
- Orders currently save with "pending payment" status; no card charged.
- **Stripe intentionally deferred** — user has an account; will connect via https://bolt.new/setup/stripe after site creation. Do not block site work for payments; checkout wired later end-to-end. Follow all server-side price validation/webhook/idempotency security rules when connecting.
- Newsletter signup is a day-one feature (implemented) — do not block on it.
- SEO: sitemap, robots.txt, canonical/Open Graph tags, structured article data, Netlify redirects from old URLs.
- User-side follow-ups communicated: create Supabase admin user accounts/passwords for the two admin emails; fill Website Settings (bio, portrait, socials).

## Open questions & assumptions

- FAQ specifics, travel/expense policies, service-area eligibility rules, and turnaround expectations pending admin configuration in settings.
- Assumes genuine photography/content supplied by admin for published reviews.
- Assume Stripe account credentials/keys will be supplied later; test-mode validation required before launch.
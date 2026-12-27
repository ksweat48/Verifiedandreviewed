# Project memory

## Product intent & audience

- "Verified & Reviewed" — editorial blog + business services platform for founder Davida Bostic; legacy app (AI search, directory, public reviews, accounts) removed by design.
- Revenue: editorial blog plus paid coverage — $199 "Get Reviewed" (remote), $499 "Get Verified & Reviewed" (on-site, eligibility confirmed pre-payment).
- Audiences: general readers, business owners buying coverage, authorized admins.

## Brand personality & voice

- Trustworthy, premium editorial magazine feel; transparent paid-coverage disclosure; founder-led without being promotional.
- No fake ratings/testimonials; placeholder content only when clearly labeled as sample/demo.

## Visual design & UX direction

- Vite + React (JSX), Tailwind, Lucide React icons, React Router, Supabase backend.
- Warm whites, charcoal text, coral accents; serif headlines + sans body; coral logo retained.
- Homepage: Featured Review, Latest Reviews grid, category filters, business promo, Meet Davida, Stay Connected newsletter.
- Article pages: galleries, video, Experience Report icons, two badge types, contact/directions, sharing, related articles, disclosure.
- Footer Connect section includes a subtle "Admin Login" link to the dashboard sign-in (deliberately low-key for regular visitors).
- Intentional "something good is on the way" empty state; responsive, accessible, lazy-loaded images, paginated feeds.

## Decisions, constraints & rationale

- **Build complete**; typecheck/build clean. Public-page "permission denied" error resolved via public read policy on the admin-check helper used by category lists and Get Featured.
- Database live with strict policies; admin authorization locked to ksweat48@gmail.com and Davidab30@gmail.com. **Both admin accounts created and sign-in tested successfully**; credentials stored only in Supabase Auth, never in code or chat/memory.
- Pages done: home, Reviews archive, articles, About, Get Featured, order form, confirmation, privacy, terms.
- Admin dashboard at /admin: sign-in gate, stats, article editor (drafts, scheduling, featured, badges, Experience Report, SEO), media library, order manager, settings panel (bio, stats, socials, packages, FAQs, categories, attributes).
- First-review publishing flow established: Articles → New article → save & publish; homepage featured slot set via star control in Articles list.
- **Three clearly-labeled sample articles seeded** (headline prefix "Sample:", first-line demo disclaimer, no ratings/badges, real stock cover photos, full Experience Report, spaced publish dates): Daily Grind Coffeehouse (Coffee & Cafés), Maple & Main Kitchen (Food & Dining), Luna Beauty Studio (Beauty & Wellness). **Star ratings deliberately refused** — platform replaced ratings with badges/Experience Report, and no fake ratings may appear. Samples are deleted from Articles as real reviews arrive.
- Orders save as "pending payment"; **Stripe deferred** — connect via https://bolt.new/setup/stripe with server-side price validation/webhooks/idempotency; don't block site work on payments.
- SEO: sitemap, robots.txt, canonical/OG tags, structured data, Netlify redirects from legacy URLs.

## Open questions & assumptions

- FAQ specifics, travel/expense policies, service-area eligibility, turnaround expectations pending admin settings configuration.
- Assumes genuine photography/content supplied by admin for published reviews; stock photos used only in labeled samples.
- User was advised to rotate the shared admin password via Supabase Auth since it was disclosed in chat; change not yet confirmed.
- Stripe keys to be supplied later; test-mode validation required before launch.
- Awaiting confirmation that the first real review has been drafted/published and samples replaced.
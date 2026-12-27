# Project memory

## Product intent & audience

- "Verified & Reviewed" — editorial blog + business services platform for founder Davida Bostic; legacy features (AI search, directory, public reviews, accounts) intentionally removed.
- Revenue: editorial blog plus paid coverage — $199 "Get Reviewed" (remote), $499 "Get Verified & Reviewed" (on-site, eligibility confirmed pre-payment).
- Audiences: general readers, business owners buying coverage, authorized admins.

## Brand personality & voice

- Trustworthy, premium editorial magazine feel; transparent paid-coverage disclosure; founder-led without being promotional.
- No fake ratings/testimonials; placeholder content only when clearly labeled as sample/demo.
- Official tagline: "All Experiences Verified & Reviewed to Know If It Was Worth the Trip."

## Visual design & UX direction

- Vite + React (JSX), Tailwind, Lucide React icons, React Router, Supabase backend.
- **Bottle & Saffron brand kit applied site-wide** (replaces earlier coral/ink palette): Bottle Green #16241E (base), Saffron Orange #C45E16 (primary, every ampersand), Straw Gold #D4B56A (accent — dark-ground rules, stamp "THE"), Cream #F2EFE6 (neutral), Cedar #2C3F36 (mid). Full specs in `01-Brand-Guide/BRAND-SPECS.md` (hex codes, CSS :root variables, Google Fonts links).
- Fonts: Archivo Black (monogram), Montserrat (wordmark, taglines, body), Bebas Neue (stamp, campaign headlines) — replaces prior serif/sans mix.
- Assets: 34 supplied files — dark/light logos (PNG+SVG), V&R monogram avatars, stamps, full favicon/app icon set; 03 Website Graphics folder (hero banners, OG card, CTA banner, About graphic, Weighted Verified Rating pillars, "Worth the Trip" badge) **not yet in project files** — only logos/stamps/avatars/favicons used so far.
- Homepage: dark editorial masthead with Worth the Trip stamp, clearer CTAs, branded business-owner sections. Header/footer use supplied lockups; badges, buttons, review cards, nav, footer, About fallback all on-brand. Social metadata refreshed.
- Reviewed badge icon switched from star to editorial book icon (star could read as a rating) — badge meanings unchanged.
- Intentional "something good is on the way" empty state; responsive, accessible, lazy-loaded images, paginated feeds.

## Decisions, constraints & rationale

- **Build complete; typecheck + production build pass.** No typecheck script existed; standard check added. Build falls back to static sitemap only (build-time content lookup unavailable) — bundle completes fine.
- Public-read Supabase policy fixed earlier permission-denied errors on category lists / Get Featured. Database locked down; admin authorization limited to two known admin emails (kept in Supabase Auth only — never in code, chat, or memory). Both admin accounts sign-in tested; **admin advised to rotate the shared password after it was disclosed in chat — not yet confirmed**.
- Pages: home, Reviews archive, articles, About, Get Featured, order form, confirmation, privacy, terms. Admin dashboard at /admin: sign-in gate, stats, article editor (drafts, scheduling, featured, badges, Experience Report, SEO), media library, order manager, settings panel; footer Admin Login link kept subtle.
- Three clearly-labeled sample articles seeded ("Sample:" prefix, demo disclaimer, no ratings/badges, stock covers, full Experience Report): Daily Grind Coffeehouse, Maple & Main Kitchen, Luna Beauty Studio. **Star ratings refused by design** — badges/Experience Report replace ratings; no fake ratings anywhere. Samples deleted as real reviews arrive.
- Orders save as "pending payment"; **Stripe deferred** — connect via https://bolt.new/setup/stripe with server-side price validation, webhooks, idempotency; don't block site work on payments.
- SEO: sitemap, robots.txt, canonical/OG tags, structured data, Netlify redirects from legacy URLs.

## Open questions & assumptions

- 03 Website Graphics folder assets not yet integrated — apply hero banners, OG share card, CTA banner, About graphic, Weighted Verified Rating pillars, Worth the Trip badge when provided.
- FAQ specifics, travel/expense policies, service-area eligibility, turnaround expectations pending admin settings configuration.
- Assumes genuine photography/content supplied by admin for published reviews; stock photos only in labeled samples.
- Admin password rotation not confirmed; Stripe keys to be supplied later, test-mode validation required pre-launch.
- Awaiting confirmation first real review is drafted/published and samples replaced.